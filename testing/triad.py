import argparse
import json
import random
import sys
import time
from pathlib import Path

from mutation.engine import count_origins
from nodes.program import Program, Seq
from testing import pipeline
from testing.fuzz import Saved, item_key, without
from testing.pipeline import Realised

FRAGILE_THRESHOLD = 0.5
PLACEBO_DRAWS = 5
PLACEBO_ATTEMPTS = 6
DECISION_RUNS = 3
REPRO_RUNS = 3
PERSIST_HITS = 1


def owned(program, item):
    roots = set()
    if isinstance(item, Seq):
        for place in item.walk():
            if place.seq.head is not None:
                roots.add(place.seq.head)
            roots.update(i for i in place.seq.items if not isinstance(i, Seq))
    else:
        roots.add(item)
    stack = list(roots)
    seen = set()
    while stack:
        nid = stack.pop()
        if nid in seen or nid not in program.nodes:
            continue
        seen.add(nid)
        node = program.nodes[nid]
        stack.extend(program.operand_nids(node))
        stack.extend(node.structural)
    return seen


def statement_units(program):
    units = []
    for place in program.sequences(library=True):
        for i in place.seq.items:
            if isinstance(i, Seq) and i.is_header():
                continue
            units.append(i)
    return units


def unit_origins(program, item):
    return {program.nodes[n].origin for n in owned(program, item) if n in program.nodes}


def partition_units(program, target):
    foreign, native = [], []
    for item in statement_units(program):
        origins = unit_origins(program, item)
        if not origins:
            continue
        if all(o != target for o in origins):
            foreign.append(item_key(item))
        elif all(o == target for o in origins):
            native.append(item_key(item))
    return foreign, native


def retag(program, target):
    clone = program.clone()
    changed = 0
    for node in clone.nodes.values():
        if node.origin != target and node.is_core():
            node.origin = target
            changed += 1
    return clone, changed


def foreign_control(program, target):
    blocks = []
    for place in program.sequences(library=True):
        head = place.seq.head
        if head is not None and place.seq.role == "body" and head in program.nodes \
                and program.nodes[head].origin != target:
            blocks.append(f"{program.nodes[head].origin}:{program.nodes[head].KIND}")
    return blocks


def remove_valid(program, keys):
    keys = list(keys)
    whole = without(program, set(keys))
    if whole is not None:
        return whole, keys
    current = program
    removed = []
    for key in keys:
        trial = without(current, {key})
        if trial is not None and len(list(trial.nodes)) < len(list(current.nodes)):
            current = trial
            removed.append(key)
    return (current, removed) if removed else (None, [])


def lift_source(program, target):
    try:
        return pipeline.lift_to(program, target)
    except Exception:
        return None


def reproduce_hits(saved, path, runs):
    hits = 0
    for _ in range(runs):
        try:
            if saved.matches(path):
                hits += 1
        except Exception:
            pass
    return hits


def crash_depth(saved, program):
    source = lift_source(program, saved.language)
    if source is None:
        return None
    try:
        realised = Realised(source, program, {})
        return pipeline.execution_depth(realised, saved.language, saved.mode, saved.timeout)
    except Exception:
        return None


def depth_fraction(info):
    if info is None or not info.get("statements"):
        return None
    return info["reached"] / info["statements"]


def variant_outcome(saved, program, base_fraction):
    source = lift_source(program, saved.language)
    if source is None:
        return {"state": "unreachable", "hits": 0, "fraction": None, "reason": "lift_failed"}
    with pipeline.workspace() as work:
        path = pipeline.write_source(work, saved.language, source)
        hits = reproduce_hits(saved, path, DECISION_RUNS)
    if hits >= PERSIST_HITS:
        return {"state": "persist", "hits": hits, "fraction": None}
    info = crash_depth(saved, program)
    fraction = depth_fraction(info)
    reached = fraction is not None and base_fraction is not None and fraction + 1e-9 >= base_fraction
    ran = info is not None and info.get("status") == "ok"
    if reached or ran:
        return {"state": "vanish", "hits": hits, "fraction": fraction}
    return {"state": "unreachable", "hits": hits, "fraction": fraction,
            "reason": "reach_parity"}


def placebo(saved, program, native_keys, k, base_fraction, rng):
    if k <= 0 or len(native_keys) < k:
        return {"applicable": False, "draws": 0, "kills": 0, "rate": None}
    draws = kills = 0
    for _ in range(PLACEBO_DRAWS):
        variant = None
        for _ in range(PLACEBO_ATTEMPTS):
            chosen = rng.sample(native_keys, k)
            trial = without(program, set(chosen))
            if trial is not None:
                variant = trial
                break
        if variant is None:
            continue
        draws += 1
        outcome = variant_outcome(saved, variant, base_fraction)
        if outcome["state"] == "vanish":
            kills += 1
    rate = kills / draws if draws else None
    return {"applicable": draws > 0, "draws": draws, "kills": kills, "rate": rate}


def is_fragile(placebo_info):
    return placebo_info["applicable"] and placebo_info["rate"] is not None \
        and placebo_info["rate"] >= FRAGILE_THRESHOLD


def decide(drop_state, retag_state, placebo_info, control_survives):
    if drop_state == "unreachable":
        return "unreachable"
    if drop_state == "vanish":
        if is_fragile(placebo_info):
            return "fragile"
        return "semantic" if retag_state == "vanish" else "structural"
    if retag_state == "vanish":
        return "semantic"
    if control_survives:
        return "structural"
    return "incidental"


def analyse(directory, timeout, rng_seed):
    record = {"directory": str(directory), "label": None, "error": None}
    try:
        saved = Saved(directory, timeout=timeout)
    except Exception as problem:
        record["error"] = f"load:{problem}"
        return record
    record.update(signature=saved.signature, language=saved.language,
                  kind=saved.record.get("kind"), mode=saved.mode)
    program_path = Path(directory) / "program.json"
    if not program_path.exists():
        record["error"] = "no_program_json"
        record["label"] = "no_program"
        return record
    program = Program.from_json(json.loads(program_path.read_text(encoding="utf-8")))
    target = saved.language
    origins = count_origins(program)
    record["origins"] = origins
    present = [lang for lang, count in origins.items() if count > 0]
    foreign_total = sum(count for lang, count in origins.items() if lang != target)
    record["present_origins"] = present
    record["foreign_nodes"] = foreign_total
    record["multi_origin"] = len(present) >= 2 and foreign_total > 0
    try:
        record["test_hits"] = reproduce_hits(saved, saved.test, REPRO_RUNS)
    except Exception as problem:
        record["error"] = f"test:{problem}"
        record["test_hits"] = 0
    lifted_source = lift_source(program, target)
    with pipeline.workspace() as work:
        if lifted_source is None:
            record["lift_hits"] = 0
        else:
            path = pipeline.write_source(work, target, lifted_source)
            record["lift_hits"] = reproduce_hits(saved, path, REPRO_RUNS)
    if record["test_hits"] == 0 and record["lift_hits"] == 0:
        record["label"] = "non_reproducing"
        return record
    if record["lift_hits"] == 0:
        record["label"] = "lift_non_reproducing"
        return record
    if not record["multi_origin"]:
        record["label"] = "single_origin"
        return record
    base = crash_depth(saved, program)
    base_fraction = depth_fraction(base)
    record["base_depth"] = base
    foreign_keys, native_keys = partition_units(program, target)
    record["foreign_units"] = len(foreign_keys)
    record["native_units"] = len(native_keys)
    rng = random.Random(rng_seed)
    drop_variant, dropped = remove_valid(program, foreign_keys)
    record["dropped_units"] = len(dropped)
    if not foreign_keys or drop_variant is None:
        drop = {"state": "none", "hits": None, "fraction": None}
        remaining = program
    else:
        drop = variant_outcome(saved, drop_variant, base_fraction)
        remaining = drop_variant
    record["drop"] = drop
    survivors = foreign_control(remaining, target)
    record["foreign_control_survives"] = survivors
    retag_variant, retagged = retag(program, target)
    record["retagged_nodes"] = retagged
    retag_out = variant_outcome(saved, retag_variant, base_fraction)
    record["retag"] = retag_out
    if drop["state"] == "vanish":
        placebo_info = placebo(saved, program, native_keys, len(dropped), base_fraction, rng)
    else:
        placebo_info = {"applicable": False, "draws": 0, "kills": 0, "rate": None}
    record["placebo"] = placebo_info
    record["label"] = decide(drop["state"], retag_out["state"], placebo_info, bool(survivors))
    record["causal"] = record["label"] in ("structural", "semantic")
    return record


def finding_dirs(root):
    return sorted(str(p.parent) for p in Path(root).rglob("finding.json")
                  if "reproducers" not in p.parts)


def main(argv=None):
    parser = argparse.ArgumentParser(prog="testing.triad")
    parser.add_argument("--finding")
    parser.add_argument("--campaign")
    parser.add_argument("--all", action="store_true")
    parser.add_argument("--root", default="testing/data/campaigns")
    parser.add_argument("--timeout", type=float, default=5.0)
    parser.add_argument("--seed", type=int, default=1)
    parser.add_argument("--limit", type=int, default=None)
    parser.add_argument("--out")
    given = parser.parse_args(argv)
    if given.finding:
        targets = [given.finding]
    elif given.campaign:
        targets = finding_dirs(given.campaign)
    elif given.all:
        targets = []
        for name in ("asan-2h-1", "asan-2h-2", "asan-2h-3", "asan-2h-4"):
            targets.extend(finding_dirs(Path(given.root) / name))
    else:
        parser.error("choose --finding, --campaign or --all")
    if given.limit:
        targets = targets[:given.limit]
    handle = open(given.out, "w", encoding="utf-8") if given.out else None
    records = []
    started = time.monotonic()
    for index, directory in enumerate(targets):
        record = analyse(directory, given.timeout, f"{given.seed}:{directory}")
        records.append(record)
        line = json.dumps(record, default=str)
        if handle:
            handle.write(line + "\n")
            handle.flush()
        print(f"[{index + 1}/{len(targets)}] {record.get('label')} "
              f"{record.get('signature', record.get('error'))}", file=sys.stderr, flush=True)
    if handle:
        handle.close()
    print(json.dumps(aggregate(records, time.monotonic() - started), indent=2, default=str))
    return 0


def aggregate(records, seconds):
    labels = {}
    for record in records:
        labels[record["label"]] = labels.get(record["label"], 0) + 1
    multi = [r for r in records if r.get("multi_origin") and r.get("lift_hits")]
    causal = [r for r in multi if r.get("causal")]
    looked = [r for r in multi if r["label"] in
              ("structural", "semantic", "incidental", "fragile")]
    return {"count": len(records), "seconds": round(seconds, 1), "labels": labels,
            "multi_origin_reproducing": len(multi),
            "classified": len(looked),
            "causal": len(causal),
            "causal_fraction": (len(causal) / len(looked)) if looked else None}


if __name__ == "__main__":
    sys.exit(main())
