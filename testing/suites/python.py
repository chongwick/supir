import argparse
import collections
import concurrent.futures
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RAW_DIR = ROOT / "testing" / "data" / "raw"
SEEDS_DIR = ROOT / "testing" / "data" / "seeds" / "python"
INDEX_PATH = SEEDS_DIR / "index.jsonl"
SUMMARY_PATH = Path(__file__).with_suffix(".md")
COMMAND = "testing/docker/run.sh python3 -m testing.suites.python [--limit N] [--sources micropython] [--jobs N]"

Source = collections.namedtuple("Source", "name repo url revision subdir license")

SOURCES = [
    Source("micropython", "micropython/micropython", "https://github.com/micropython/micropython",
           "v1.25.0", "tests", "MIT"),
]

ALLOWED_SUBDIRS = ("basics", "float", "unicode", "misc", "stress", "cpydiff", "extmod", "io")

IMPORT_ALLOW = frozenset(("re", "json", "struct", "array", "collections", "heapq", "binascii",
                          "zlib", "hashlib", "itertools", "math", "io"))

MAX_BYTES = 20 * 1024
CHECK_TIMEOUT = 20
RUN_TIMEOUT = 10
CLONE_TIMEOUT = 3600

UNSAFE_PATTERNS = [
    ("subprocess", r"\bsubprocess\b"),
    ("os_system", r"\bos\s*\.\s*(?:system|popen|exec[lv]|spawn\w*|fork|kill|remove|unlink|rmdir|"
                  r"removedirs|rename|replace|chmod|chown|abort|_exit|urandom)\b"),
    ("shutil_write", r"\bshutil\s*\.\s*(?:rmtree|move|copy\w*|make_archive)\b"),
    ("open_write", r"\bopen\s*\([^)]*['\"][rwax+b]*[wax][rwax+b]*['\"]"),
    ("vfs_mount", r"\b(?:vfs|os)\s*\.\s*(?:mount|umount|VfsFat|VfsLfs\w*)\b"),
    ("socket", r"\bsocket\b"),
    ("network", r"(?<![\w.])(?:network|usocket|urequests|requests|ussl|ssl)\s*(?:\.|import|\b)"),
    ("asyncio", r"\basyncio\b"),
    ("multiprocessing", r"\bmultiprocessing\b"),
    ("threading", r"(?<![\w.])(?:threading|_thread)\b"),
    ("ctypes", r"\b(?:ctypes|uctypes)\b"),
    ("signal", r"\bsignal\s*\.\s*(?:alarm|setitimer|raise_signal|pthread_kill)\b"),
    ("resource", r"\bresource\s*\.\s*setrlimit\b"),
    ("dynamic_import", r"\b__import__\s*\("),
    ("exec_eval", r"\b(?:exec|eval)\s*\("),
    ("input", r"(?<![\w.])input\s*\("),
    ("tempfile_write", r"\btempfile\b"),
    ("sys_exit", r"\bsys\s*\.\s*(?:exit|setrecursionlimit)\b"),
    ("gc_disable", r"\bgc\s*\.\s*(?:disable|set_threshold|set_debug)\b"),
    ("faulthandler", r"\bfaulthandler\b"),
]
UNSAFE = [(name, re.compile(pattern)) for name, pattern in UNSAFE_PATTERNS]

IMPORT_PATTERN = re.compile(r"(?m)^[ \t]*(?:import|from)\s+[.\w]")

RULES = (["too_large", "not_utf8", "empty", "uses_import"]
         + [name for name, _ in UNSAFE_PATTERNS]
         + ["syntax_error", "check_timeout", "run_error", "run_timeout", "duplicate"])


def log(message):
    print(message, file=sys.stderr, flush=True)


def run_git(arguments):
    return subprocess.run(
        ["git", *arguments],
        check=True,
        capture_output=True,
        timeout=CLONE_TIMEOUT,
        env=dict(os.environ, GIT_TERMINAL_PROMPT="0"),
    ).stdout.decode("utf-8", "replace").strip()


def fetch_source(source):
    checkout = RAW_DIR / source.name
    try:
        if not (checkout / ".git").is_dir():
            partial = RAW_DIR / (source.name + ".partial")
            shutil.rmtree(partial, ignore_errors=True)
            shutil.rmtree(checkout, ignore_errors=True)
            log(f"cloning {source.url} at {source.revision}")
            run_git(["clone", "--depth", "1", "--branch", source.revision, "--filter=blob:none",
                     "--sparse", source.url, str(partial)])
            run_git(["-C", str(partial), "sparse-checkout", "set", source.subdir])
            partial.rename(checkout)
        if not (checkout / source.subdir).is_dir():
            run_git(["-C", str(checkout), "sparse-checkout", "set", source.subdir])
        if not (checkout / source.subdir).is_dir():
            log(f"skipping {source.name}: {source.subdir} is missing")
            return None
        return run_git(["-C", str(checkout), "rev-parse", "HEAD"])
    except (OSError, subprocess.SubprocessError) as error:
        log(f"skipping {source.name}: {error}")
        detail = getattr(error, "stderr", None)
        if detail:
            log(detail.decode("utf-8", "replace"))
        return None


def list_test_files(source, limit):
    found = []
    base = RAW_DIR / source.name / source.subdir
    for name in ALLOWED_SUBDIRS:
        directory = base / name
        if not directory.is_dir():
            continue
        for dirpath, subdirectories, names in os.walk(directory):
            subdirectories.sort()
            for entry in names:
                path = Path(dirpath) / entry
                if entry.endswith(".py") and entry != "__init__.py" and not path.is_symlink():
                    found.append(path)
    found.sort()
    return found if limit is None else found[:limit]


def unsafe_rule(text):
    for name, pattern in UNSAFE:
        if pattern.search(text):
            return name
    return None


def imports_allowed(text):
    saw = False
    for raw in text.split("\n"):
        line = raw.strip()
        if line.startswith("import "):
            saw = True
            for part in line[len("import "):].split(","):
                token = part.strip().split(" ")[0]
                if token.split(".")[0] not in IMPORT_ALLOW:
                    return False
        elif line.startswith("from "):
            saw = True
            rest = line[len("from "):].split(" import ", 1)
            if len(rest) != 2 or rest[0].strip().split(".")[0] not in IMPORT_ALLOW:
                return False
    return saw


def prepare_file(path):
    if path.stat().st_size > MAX_BYTES:
        return "too_large", None
    try:
        text = path.read_bytes().decode("utf-8")
    except UnicodeDecodeError:
        return "not_utf8", None
    rule = unsafe_rule(text)
    if rule:
        return rule, None
    if IMPORT_PATTERN.search(text) and not imports_allowed(text):
        return "uses_import", None
    text = text.replace("\r\n", "\n").rstrip()
    if sum(1 for line in text.split("\n") if line.strip()) < 2:
        return "empty", None
    return None, (text + "\n").encode("utf-8")


def syntax_rule(path):
    try:
        completed = subprocess.run(
            [sys.executable, "-I", "-B", "-m", "py_compile", path],
            stdin=subprocess.DEVNULL, capture_output=True, timeout=CHECK_TIMEOUT)
    except subprocess.TimeoutExpired:
        return "check_timeout"
    return None if completed.returncode == 0 else "syntax_error"


def run_rule(path):
    try:
        completed = subprocess.run(
            [sys.executable, "-I", "-B", path],
            stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
            timeout=RUN_TIMEOUT, cwd=os.path.dirname(path),
            env={"PATH": os.environ.get("PATH", ""), "HOME": os.environ.get("HOME", "/tmp"),
                 "LANG": "C.UTF-8", "LC_ALL": "C.UTF-8", "PYTHONDONTWRITEBYTECODE": "1"})
    except subprocess.TimeoutExpired:
        return "run_timeout"
    return None if completed.returncode == 0 else "run_error"


def classify(path):
    verdict = syntax_rule(path)
    if verdict:
        return verdict
    return run_rule(path)


def process_source(source, commit, limit, jobs):
    files = list_test_files(source, limit)
    counts = collections.Counter(seen=len(files))
    candidates = []
    accepted = []
    checkout = RAW_DIR / source.name
    with tempfile.TemporaryDirectory() as workspace:
        for number, path in enumerate(files):
            rule, content = prepare_file(path)
            if rule:
                counts[rule] += 1
                continue
            staged = os.path.join(workspace, f"{number}.py")
            Path(staged).write_bytes(content)
            candidates.append((path, staged, content))
        log(f"{source.name}: checking {len(candidates)} of {len(files)} files")
        with concurrent.futures.ThreadPoolExecutor(max_workers=jobs) as pool:
            verdicts = list(pool.map(lambda item: classify(item[1]), candidates))
        for (path, _, content), verdict in zip(candidates, verdicts):
            if verdict:
                counts[verdict] += 1
                continue
            record = {
                "id": hashlib.sha1(content).hexdigest()[:16],
                "lang": "python",
                "source_repo": source.repo,
                "source_commit": commit,
                "source_path": path.relative_to(checkout).as_posix(),
                "license": source.license,
                "bytes": len(content),
            }
            accepted.append((record, content))
    return counts, accepted


def seed_path(seed_id):
    return SEEDS_DIR / f"{seed_id}.py"


def write_atomically(path, content):
    temporary = path.with_name(path.name + ".tmp")
    temporary.write_bytes(content)
    os.replace(temporary, path)


def load_index():
    if not INDEX_PATH.exists():
        return {}
    records = (json.loads(line) for line in INDEX_PATH.read_text("utf-8").splitlines() if line.strip())
    return {record["id"]: record for record in records if seed_path(record["id"]).exists()}


def save_index(records):
    lines = "".join(json.dumps(records[seed_id]) + "\n" for seed_id in sorted(records))
    write_atomically(INDEX_PATH, lines.encode("utf-8"))
    for path in SEEDS_DIR.iterdir():
        if path != INDEX_PATH and (path.suffix != ".py" or path.stem not in records):
            path.unlink()


def format_table(names, totals):
    rows = [["rule", *names, "total"]]
    for column in ["seen", "kept", *RULES]:
        values = [totals[name][column] for name in names]
        rows.append([column, *map(str, values), str(sum(values))])
    lines = ["| " + " | ".join(row) + " |" for row in rows]
    lines.insert(1, "|" + "---|" * len(rows[0]))
    return "\n".join(lines)


def write_summary(table, results, total):
    sources = "\n".join(
        f"| {source.name} | {source.url} | {source.revision} | `{source.subdir}` "
        f"| {source.license} | `{commit}` |"
        for source, commit, _, _ in results
    )
    text = "\n".join(
        [
            "# Python seed corpus",
            "",
            "```",
            COMMAND,
            "```",
            "",
            "Output: `testing/data/seeds/python/<id>.py` and `testing/data/seeds/python/index.jsonl`.",
            "",
            "Seeds are self-contained MicroPython test scripts that run to completion under "
            "CPython. Every candidate is run once in isolation and kept only when it exits zero, "
            "so the corpus favours programs that execute cleanly rather than framework test files.",
            "",
            "Imports of a fixed allowlist of deterministic standard-library modules are kept: "
            + ", ".join(f"`{name}`" for name in sorted(IMPORT_ALLOW)) + ". The translation re-emits "
            "these `import` statements and the lift hoists them back to the top of the lifted "
            "Python, so seeds that rely on these modules run once lifted instead of failing with "
            "a NameError. A seed that imports anything outside the allowlist is still dropped as "
            "`uses_import`. With imports preserved the `extmod` and `io` subdirectories, which "
            "exercise the native extension modules, are included.",
            "",
            "Subdirectories kept from `tests`: " + ", ".join(f"`{name}`" for name in ALLOWED_SUBDIRS) + ".",
            "",
            "## Sources",
            "",
            "| name | repository | revision | path | license | commit |",
            "|---|---|---|---|---|---|",
            sources,
            "",
            "## Last full run",
            "",
            table,
            "",
            f"Total seeds: {total}",
            "",
        ]
    )
    write_atomically(SUMMARY_PATH, text.encode("utf-8"))


def parse_arguments(argv):
    names = [source.name for source in SOURCES]
    parser = argparse.ArgumentParser(prog="python3 -m testing.suites.python")
    parser.add_argument("--limit", type=int, default=None)
    parser.add_argument("--sources", default=",".join(names))
    parser.add_argument("--jobs", type=int, default=os.cpu_count() or 4)
    arguments = parser.parse_args(argv)
    requested = [name.strip() for name in arguments.sources.split(",") if name.strip()]
    unknown = set(requested) - set(names)
    if unknown:
        parser.error("unknown sources: " + ", ".join(sorted(unknown)))
    if arguments.jobs < 1 or (arguments.limit is not None and arguments.limit < 0):
        parser.error("--jobs must be positive and --limit must not be negative")
    arguments.selected = [source for source in SOURCES if source.name in requested]
    return arguments


def main(argv=None):
    arguments = parse_arguments(argv)
    SEEDS_DIR.mkdir(parents=True, exist_ok=True)
    RAW_DIR.mkdir(parents=True, exist_ok=True)

    results = []
    skipped = []
    for source in arguments.selected:
        commit = fetch_source(source)
        if commit is None:
            skipped.append(source.name)
            continue
        counts, accepted = process_source(source, commit, arguments.limit, arguments.jobs)
        results.append((source, commit, counts, accepted))

    previous = load_index()
    records = dict(previous)
    claimed = set()
    for source, _, counts, accepted in results:
        for record, content in accepted:
            if record["id"] in claimed:
                counts["duplicate"] += 1
                continue
            claimed.add(record["id"])
            if not seed_path(record["id"]).exists():
                write_atomically(seed_path(record["id"]), content)
            records[record["id"]] = record
            counts["kept"] += 1
    stale = set(previous) - claimed
    for seed_id in stale:
        records.pop(seed_id, None)
    save_index(records)

    table = format_table([source.name for source, _, _, _ in results],
                         {source.name: counts for source, _, counts, _ in results})
    print(table)
    for source, commit, _, _ in results:
        print(f"{source.name} commit: {commit}")
    print(f"seeds total: {len(records)}")
    if skipped:
        print("sources skipped: " + ", ".join(skipped))
    if arguments.limit is None and len(results) == len(SOURCES):
        write_summary(table, results, len(records))
    return 0


if __name__ == "__main__":
    sys.exit(main())
