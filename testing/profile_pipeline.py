import argparse
import json
import sys
import time

from mutation.engine import MutationConfig
from testing.pipeline import (IR_ROOT, Corpus, StageFailure, derived_rng, execute, generate,
                              realise)
from testing.runners.registry import runner_class

HARNESS_PHASES = ("load", "mutate", "prepare", "lift", "measure")
INTERP_PHASES = ("syntax", "run", "depth", "confirm")


def modes_for(targets):
    return {language: list(runner_class(language).modes()) for language in targets}


def accumulate(source, into):
    for name, value in source.items():
        into[name] = into.get(name, 0.0) + value


def plan(index, targets):
    if index % 2 == 0:
        return "pooled", list(targets)
    language = targets[(index // 2) % len(targets)]
    return f"native:{language}", [language]


def run_target(candidate, language, pool, key, modes, timeout, measure, clock, counts):
    rng = derived_rng(key, language)
    realised = realise(candidate, language, pool, rng, measure, clock)
    outcomes = execute(realised, language, tuple(modes[language]), timeout, None, clock)
    counts["tests"] += 1
    counts["executions"] += len(outcomes)
    for outcome in outcomes:
        counts["status"][outcome.result.status] = \
            counts["status"].get(outcome.result.status, 0) + 1


def profile(args):
    corpus = Corpus(args.corpus)
    pool = corpus.pool(args.pool_size)
    targets = corpus.languages()
    modes = modes_for(targets)
    config = MutationConfig()
    totals = {}
    counts = {"candidates": 0, "tests": 0, "executions": 0, "generate_failures": 0,
              "target_failures": 0, "status": {}}
    started = time.monotonic()
    for index in range(args.count):
        if args.budget and time.monotonic() - started >= args.budget:
            break
        arm, these = plan(index, targets)
        key = f"{args.seed}:{arm}:{index}"
        clock = {}
        try:
            candidate = generate(corpus, derived_rng(key), arm, config, key, clock)
        except StageFailure:
            counts["generate_failures"] += 1
            accumulate(clock, totals)
            continue
        counts["candidates"] += 1
        for language in these:
            try:
                run_target(candidate, language, pool, key, modes, args.timeout, args.measure,
                           clock, counts)
            except StageFailure:
                counts["target_failures"] += 1
        accumulate(clock, totals)
    wall = time.monotonic() - started
    return summarise(totals, counts, wall, targets, modes, args)


def summarise(totals, counts, wall, targets, modes, args):
    measured = sum(totals.values())
    harness = sum(totals.get(name, 0.0) for name in HARNESS_PHASES)
    interp = sum(totals.get(name, 0.0) for name in INTERP_PHASES)

    def share(part):
        return round(100.0 * part / measured, 2) if measured else None

    phases = {name: {"seconds": round(value, 4), "percent": share(value)}
              for name, value in sorted(totals.items(), key=lambda pair: -pair[1])}
    return {
        "config": {"count": args.count, "timeout": args.timeout, "pool_size": args.pool_size,
                   "seed": args.seed, "measure": args.measure, "corpus": args.corpus,
                   "targets": targets, "modes": modes},
        "wall_seconds": round(wall, 3),
        "counts": counts,
        "tests_per_second_single_process": round(counts["tests"] / wall, 3) if wall else None,
        "phase_seconds_total": round(measured, 4),
        "phases": phases,
        "rollup": {
            "harness_seconds": round(harness, 4), "harness_percent": share(harness),
            "interpreter_seconds": round(interp, 4), "interpreter_percent": share(interp)}}


def render(report):
    lines = []
    config = report["config"]
    lines.append(f"profile: {config['count']} candidates, measure={config['measure']}, "
                 f"timeout={config['timeout']}s, targets={','.join(config['targets'])}")
    lines.append(f"modes: " + "; ".join(f"{k}={'+'.join(v)}" for k, v in config["modes"].items()))
    counts = report["counts"]
    lines.append(f"candidates {counts['candidates']}, tests {counts['tests']}, executions "
                 f"{counts['executions']}, generate_failures {counts['generate_failures']}, "
                 f"target_failures {counts['target_failures']}")
    lines.append(f"status: " + ", ".join(f"{k} {v}" for k, v in sorted(counts["status"].items())))
    lines.append(f"wall {report['wall_seconds']}s, "
                 f"{report['tests_per_second_single_process']} tests/s (single process)")
    lines.append("")
    lines.append(f"{'phase':<10} {'seconds':>10} {'percent':>8}")
    for name, cell in report["phases"].items():
        lines.append(f"{name:<10} {cell['seconds']:>10.4f} {cell['percent']:>7}%")
    roll = report["rollup"]
    lines.append("")
    lines.append(f"{'harness':<10} {roll['harness_seconds']:>10.4f} {roll['harness_percent']:>7}%"
                 "   (load+mutate+prepare+lift)")
    lines.append(f"{'interp':<10} {roll['interpreter_seconds']:>10.4f} "
                 f"{roll['interpreter_percent']:>7}%   (syntax+run)")
    return "\n".join(lines)


def build_parser():
    parser = argparse.ArgumentParser(prog="testing.profile_pipeline")
    parser.add_argument("--count", type=int, default=200)
    parser.add_argument("--timeout", type=float, default=5.0)
    parser.add_argument("--pool-size", type=int, default=400)
    parser.add_argument("--seed", type=int, default=0)
    parser.add_argument("--corpus", default=str(IR_ROOT))
    parser.add_argument("--measure", action="store_true")
    parser.add_argument("--budget", type=float, default=0.0)
    parser.add_argument("--json", action="store_true")
    return parser


def main(argv=None):
    args = build_parser().parse_args(argv)
    report = profile(args)
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(render(report))
    return 0


if __name__ == "__main__":
    sys.exit(main())
