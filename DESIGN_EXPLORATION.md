# SeqFuzz-multi: design exploration

A structured exploration of alternative designs for the cross-language SeqIR fuzzer, run as three Fable design agents (one per theme) plus a cross-critique discussion round, then validated with cheap experiments. The production 12-node 6h ASan campaign ran untouched throughout; experiments used the local machine plus at most 4 fry cores.

## 1. How the fuzzer works today, and five things that reframe the design

Pipeline: parse source to SeqIR (origin-tagged nodes), mutate the IR (optionally splicing in nodes that originated in other languages = the pooled/cross-language arm), lift to target source, run on an AddressSanitizer interpreter, classify crashes and cross-mode divergences, dedup by signature. It is fully blackbox.

The three agents, reading the real code, independently surfaced five facts that change what is worth building:

1. **The cross-language bias knob is nearly dead.** `generate()` draws one donor per language, so `pick_source`'s `cross_language_bias` only moves the foreign-donor probability across 0.60–0.80 as the knob goes 0→1. The lever that is supposed to control "how cross-language" a run is barely moves it.
2. **Donor selection is uniform and unweighted.** Donors come from `Corpus.sample_entry(donor=True)` = `rng.choice(found)` over the whole per-language index (js 27k, ruby 11k, php 10k, python 0.5k), ignoring source weights. `--pool-size` tunes a *different* pool (the builtin-adaptation/degrade pool), not donors.
3. **The divergence oracle is ~60% OOM noise.** The `RESOURCE` suppressor is case-sensitive and misses QuickJS's lowercase "out of memory" and "stack overflow", so memory-exhaustion divergences are recorded as findings. Quantified in E0 below.
4. **Python imports are dropped at translation**, not in the lifter (`st_Import` returns), so 18% of python seeds are filtered out and the whole `_sre/_json/_struct/zlib` native-extension surface is never exercised.
5. **The queue has no novelty signal.** Admission uses fixed scores (divergence 8, new-error-class 4, slow 2, survived 1) with a 0.25 survivor coin-flip; nothing measures whether a kept program was actually new, and no feedback flows from how an entry's children performed.

The research question the project exists to answer — *does cross-language node mixing find bugs single-language fuzzing would not?* — is bottlenecked less by the mutator and more by (3) measurement honesty and by the fact that only crashes are a usable oracle at micro scale.

## 2. Design ideas (by theme) and what the discussion converged on

### Theme A — cross-language mutation and honest causal measurement
- **Online origin-ablation triad (top pick).** DROP (remove entirely-foreign units), RETAG (flip foreign core nodes to native origin and re-lift), PLACEBO (remove equal random native units), with a reach-parity guard, labelling each finding incidental / structural / semantic / fragile / unreachable. Separates foreign-*present* from foreign-*needed*. Built and run as E1.
- **Explicit foreign-dose parameter with matched donor count.** Replace the muddled bias with a three-way self/native/foreign draw and give pooled and native arms the same donor count (today pooled gets 1 donor, native 3, confounding foreignness with donor diversity). Needs a small `--mutation` CLI patch.
- Liftability-aware foreign grafts; a foreign-wrapper operator; an adaptive per-pair bandit (deprioritised — reward too sparse).

### Theme B — grey-box feedback, scheduling, pool construction
- **Novelty-admission (top pick).** Diagnostic-template feedback (treat each normalised warning/error template as a reached-check, rarity-scored) plus structural-novelty admission (hashed IR feature set over origin-tagged node bigrams) replacing the survivor coin-flip. Real coverage instrumentation is argued infeasible inside a 4-core budget; these proxies are the affordable substitute.
- **Yield-based power schedule.** Credit a queue entry by how many first-seen-signature children it produced, not by its admission reason; decay on rediscovery so re-crashing is not rewarded.
- Feature-based corpus distillation and origin-balanced donors.
- First probe (E2): a queue ablation to test whether the current queue beats random at all.

### Theme C — oracles and bug surface
- **Oracle hygiene (prerequisite).** Widen the OOM regex; add a soft internal-error oracle (python `SystemError`, QuickJS non-OOM `InternalError`, php `zend_` fatals); tighten python benign-abort masking. Done as E0.
- **Version differential as a mode** (main-HEAD vs release) to give php/ruby/python the semantic oracle they lack. Ranked lower by the discussion (needs release binaries + three python harness fixes + a precision-unknown gate).
- **Re-emit python imports** to unlock native-extension code (candidate E3).
- Error-Pareto then targeted builtin adaptation or statement guards to recover the depth that mixing destroys.

### Points of agreement from the cross-critique
- The causal label is an **audit metric, not an online reward** (too sparse at ~1 novel-foreign finding / 20k tests). Online energy stays with dense proxies; the label validates whether those proxies steer toward real transfer.
- **Divergence is not a usable dependent variable at micro-campaign scale** — use unique crash signatures, survivors/1000, ok% and depth.
- Donor selection is a single shared hook; A owns it. Equal donor counts per arm are needed before any pooled-vs-native comparison is trustworthy.
- Oracle hygiene (E0) gates anything that counts divergences, including B's queue ablation.

## 3. Experiments and results

### E0 — oracle hygiene re-score (local, 0 fry cores) — DONE
Re-scored 321 saved divergence findings with the widened regex.
- **194/321 (60%) are OOM/resource noise** the one-line fix suppresses; a further 12 are lowmem silent-OOM needing an exit-kind rule; ~115 survive.
- Much of the surviving residue is **benign var_dump refcount/interning nondeterminism** that warrants its own normaliser.
- A genuine residue remains, including real crash-divergences: a php JIT-CFG `heap-buffer-overflow` (`zend_jit_build_cfg`) and a V8 `DescriptorArray::CheckNameCollisionDuringInsertion` check failure.
- Takeaway: divergence is unusable as a *raw* count but, after hygiene, surfaces real bugs. Fix is ~3 small changes (regex, lowmem rule, refcount normaliser).

### E1 — cross-language causal ablation triad (local docker, pinned image) — DONE, minimise-confirmed
`testing/triad.py`: DROP/RETAG/PLACEBO + reach-parity guard, then the project's own `--minimise` (level-4) test as the ground-truth check. 104 distinct findings (72 crashes, 32 divergences) at 80% reproduction on the pinned image. (An initial enumeration bug double-counted `reproducers/` subdirs and inflated the first pass; corrected.)
- Of the **7 reproducing multi-origin crashes**, the triad flagged 3 as causal; minimisation **confirmed 2 and downgraded 1** (a true triad false-positive where the "structural" heuristic fired on incidental scaffolding that minimisation strips).
- **Final: 2 of 7 (28.6%) are causally cross-language; 5 are incidental.** The 2 confirmed are *exactly* the project's two documented case studies (ruby-GC semantic, php-PCRE structural), with minimised origin histograms matching the doc. Minimisation finds **no additional** causal cross-language crash.
- **Composition over-counts cross-language crash causation by ~3.5x** (7→2) at the distinct-finding level, ~2x (4→2) in the doc's novel+foreign framing. Both strongly corroborate the central claim.
- Triad vs minimisation: all incidental calls held; 2/3 causal calls correct, 1 structural false-positive. The "foreign-control-survives-DROP" structural heuristic is *not* a load-bearing proof — any structural verdict must be gated behind minimisation-survival (or an added unwrap ablation). DROP never vanishes on a crash payload and PLACEBO never ran on crashes, so fragility stayed uncalibrated. Divergence causal labels are unreliable (the heuristic over-fires on the E0 OOM noise).
- Conclusion: **ablation/minimisation is necessary; node-origin composition alone over-reports cross-language causation by 2–3.5x.** This is the single most important design conclusion for the paper's central claim. It argues both for promoting a (minimisation-gated) causal label to first-seen findings, and — soberingly — that across four 2h ASan campaigns there were only **two** genuinely causal cross-language crashes, both already known. The cross-language arm's crash yield is real but small; the honest contribution story is about *measurement*, and about semantic/depth bugs the crash oracle cannot see (see E0, E3).

### E3 — python import re-emission (local docker) — DONE
Re-emit allowlisted deterministic stdlib imports (re/json/struct/array/collections/heapq/binascii/zlib/hashlib/itertools/math/io) as hoisted prelude statements; relax the `uses_import` corpus filter; re-admit `extmod`/`io`.
- **+101 kept python seeds** (526→627). On the unlocked seeds, lift-run **ok% = 93.1%** — far above the ~34% baseline, because these seeds lift cleaner than general mutated python, so admitting them does not drag ok% down.
- New C-accelerated extension code now reached by lifted seeds: `_sre, _json, _struct, _collections, _io, _hashlib, _heapq, array, binascii, math` — surface the corpus previously discarded entirely.
- Full test suite green (2069 passed); no regressions.
- Honest correction to the design: name-binding was unnecessary (the global-VarRef fallback already resolved all module/from-import usage); only the import *line* was missing. The 7 remaining failures among admitted seeds are pre-existing lift gaps now exposed (module-qualified class bases like `io.IOBase`, `namedtuple`), not caused by the change — a tight follow-up.
- Caveat for the cross-language arm: import-bound bare names spliced into non-python programs degrade to neutralised NULLs (semantically lossy); module-attribute usage still routes through the builtin adapter. So imports help python-as-target a lot, but module-bound nodes are only approximations when mixed into other languages — they should be treated as python-affine in the pool (handoff to the mutation theme).

### E2 — queue ablation (fry, 4 cores) — DONE (inconclusive on crashes, informative on cost)
Q in {0, 0.5, 0.9} + a second seed, php/js single-mode to remove divergence noise, jobs 1, 15k tests each. Tests whether re-queuing survivors/novel parents beats random (Q=0). Three of four arms finished (q0 seed1, q05 seed1, q05 seed2); the Q=0.9 arm hit the 3h30 wall limit incomplete because enabling the queue slowed throughput far more than estimated.

**On the headline metric (crashes) the ablation is underpowered and cannot separate the arms.** At 15k tests per arm, the whole experiment produced exactly one finding: a single php-pooled crash that appears at the *same test index* in both seed-1 arms (q0 and q05) and is absent from seed-2 — so it came from the base-corpus mutation path, independent of Q. Unique signatures: 0 in every arm. The queue-vs-random question simply does not resolve on crash counts at this budget (as the design agents predicted).

**Two real signals did emerge, both about the queue's *cost*, not its benefit:**
1. **Throughput: enabling the queue is ~2.7× slower.** Q=0 ran at 3.71 tests/s; both Q=0.5 arms ran at 1.35–1.41 tests/s. The queue steers mutation toward larger/deeper descendants that cost more to lift and execute.
2. **Survivor rate drops sharply under the queue.** survivors/1000 (programs that ran clean and were candidates to re-queue): php-pooled 620 (Q=0) → 424 / 392 (Q=0.5); js-native 634 → 408 / 398. With "% from queue" ≈ 50% confirming the queue supplied half the parents as designed, this means queued descendants are *more* likely to error/hang/be non-survivors — the queue is pushing the distribution toward rougher, heavier programs.

So the current fixed-score queue measurably changes what gets fuzzed (heavier, rougher, slower) but at this scale shows **no crash benefit to justify a ~2.7× throughput tax**. That is not proof the queue is useless — 15k tests is far too few to see crash separation — but it sharpens the case in the roadmap: before investing in grey-box feedback, the queue needs a denser *novelty* proxy (unique error-templates / IR-feature coverage per 1000) that demonstrably earns back its throughput cost, rather than the current score that just produces more composition. The right follow-up is a much longer run (or the error-template metric) rather than more crash-counting at this scale.

## 4. Synthesis and a prioritised roadmap

What the exploration most strongly supports:

1. **Make cross-language causation first-class, not inferred.** The 2–3.5x over-count (E1) means every composition-based cross-language statistic in the project is roughly double-to-triple the real causal rate, and only 2 genuinely causal cross-language crashes exist across the four campaigns (both already documented). Report "causal cross-language" instead of "cross-language by composition" everywhere, and promote a causal label to first-seen findings — but gate any "structural" verdict behind the minimisation-survival test, since the cheap triad heuristic produced a false positive (1 of 3 causal calls).
2. **Fix the oracle before trusting any divergence number.** The three-change hygiene (E0) is cheap and unblocks php/ruby/python differential oracles later.
3. **Give the mutator a real cross-language lever.** The dose parameter + matched donor count is a small patch that turns a dead knob into a measurable dose-response and removes the pooled-vs-native confound.
4. **Then, and only then, invest in grey-box feedback.** Novelty-admission (template + IR-feature) is the right next step, but it should be evaluated against the E2 queue-ablation baseline and with the E1 causal label as the audit, so the proxy is shown to steer toward *real* transfer rather than more composition.
5. **Fidelity is a cheap, large bug-surface multiplier — do it.** E3 showed re-emitting python imports adds 101 seeds that lift at 93% ok and newly reach ten C-accelerated extension modules (`_sre/_json/_struct/...`) where memory bugs live — at zero cost to overall ok% and with no regressions. This is the best effort/reward ratio in the whole exploration. The natural next fidelity steps (module-qualified class bases, then widening builtin adaptation to lift the general ok% off ~34%) directly deepen execution into the interpreter internals the crash oracle needs reached.

Deferred / lower return for the cost: a second JS engine differential (drowns in noise, off the research question); an adaptive per-pair bandit (reward too sparse); full coverage instrumentation (infeasible in the core budget).

## 5. Limitations of this exploration
- Experiments were deliberately cheap; crash findings are sparse, so live micro-campaign crash counts are underpowered and the trustworthy numbers come from re-scoring and replaying *saved* findings, not new fuzzing.
- E1's structural label leans on one discriminator pending minimisation confirmation.
- E2 is underpowered on crashes (1 Q-independent finding across all arms at 15k tests/arm); its conclusions rest on throughput and survivor-rate proxies, not on bug counts, and the Q=0.9 arm did not finish.
- The design agents are reasoning models; their code claims were spot-checked but not all were independently re-verified line by line.
