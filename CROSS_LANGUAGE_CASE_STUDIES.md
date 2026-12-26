# Cross-language contribution: case studies and methodology

Source: the four 2-hour ASan campaigns `asan-2h-1..4` (php/js/ruby targets, pooled+native arms,
seeds 2/3/4/5), ~94k tests total. This document answers two questions: how a finding's
cross-language contribution is tracked, and which findings the cross-language machinery actually
caused (as opposed to merely co-occurred with).

## How cross-language contribution is tracked

Provenance is recorded at four levels, in increasing order of rigor. The first three are computed
automatically during a campaign; the fourth is an explicit ablation.

1. **Node-origin composition.** Every SeqIR node carries an `origin` language. A crashing program's
   node-origin histogram (and the derived `mix`, `fuzz.py:470-471`) shows which languages' material
   is present. This is necessary but not sufficient: a foreign node being present does not prove it
   lies on the crash's data or control path.

2. **Discovery-arm exclusivity.** Each finding records `arm` = `pooled` or `native`, and the campaign
   summary lists crashes "found only by pooled". A pooled-only finding means native single-language
   fuzzing did not reach the signature. Caveat: the pooled arm also splices php-into-php, so
   pooled-only is a statement about the splicing arm, not proof that a *foreign* language was needed.

3. **`in_seed` ancestor re-execution (a built-in ablation).** `check_ancestors` (`fuzz.py:251`) takes
   every unmutated ancestor seed that fed the spliced program, lifts each one alone to the target
   language, runs it, and checks for the same crash signature. `in_seed = False` means no single
   ancestor crashes on its own: only the spliced combination does. This proves the combination is
   necessary, but does not isolate which language contributed.

4. **Minimisation ablation (the causal test).** `python3 -m testing.fuzz --minimise <dir>` reduces the
   program to a fixpoint minimal crasher, re-confirming the signature on every step. Inspecting the
   node-origin histogram of `minimised.json` then shows which origins survive reduction. Foreign-origin
   nodes that survive are load-bearing; nodes that are stripped were incidental scaffolding the pooled
   arm happened to wrap around the bug.

The headline lesson: levels 1-3 are correlational and over-count cross-language causation. Level 4 is
the test that settles it.

## Result across the series

72 crash findings. 4 are both novel (`in_seed = False`) and carry foreign-origin nodes in the actual
crashing program. Minimisation ablation then splits those 4 in half:

| Finding | Target | Before ablation | After ablation (minimal crasher) | Cross-language contribution |
| --- | --- | --- | --- | --- |
| Ruby GC use-after-poison (`asan-2h-4`) | ruby | php39 + ruby17 + js5 | **php16 + ruby3** | strong (minimal crasher is majority php) |
| PHP PCRE/SPL UAF (`asan-2h-3`) | php | php39 + ruby8 | **php7 + ruby3** | moderate (ruby control structure load-bearing) |
| PHP PCRE/SPL UAF (`asan-2h-1`) | php | js6 + ruby5 + php9 | php9 + js1 | incidental (foreign stripped to one node) |
| PHP DatePeriod null-ptr (`asan-2h-1`) | php | php20 + ruby1 | php20 + ruby1 (irreducible) | uncertain (one node, program un-minimisable) |

So node-origin composition flagged 4 cross-language findings; ablation confirms 2 as causal and
demotes 2 to incidental. Composition over-counts by roughly 2x, which is exactly why level 4 matters.

## Case study 1 (strong): PHP control flow drives a Ruby GC crash

- Finding: `ruby:asan:use-after-poison:heap_page_allocate|heap_page_allocate_and_initialize|gc_verify_compaction_references`
- Target ruby, interp mode, reproduced 3/3; minimised 61 -> 19 nodes, 5/5 reruns, fixpoint.
- Minimal crasher:

```ruby
while __php_try(:<, (-2147483648), [23, (-23), 23.45, (-23.45), 23, 23, "23", "23.45", "2.345e1", true, false].length())
    v98 = :empty
    v99 = GC.verify_compaction_references(expand_heap: true, toward: v98)
end
```

- The surviving php-origin nodes are the loop itself: `For`, `BinaryOp(lt)`, the `length` call, the
  `ArrayLit` with eleven literals, and the `-2147483648` (INT32_MIN) loop bound. The ruby-origin part
  is only the `GC.verify_compaction_references` call.
- Reading: the crash needs the GC-compaction verifier invoked many times under churn. A php-origin
  loop, counting up from INT32_MIN over a php array of mixed-type literals, supplies exactly that
  iteration stress. Lifted to ruby, that php loop structure is what repeatedly drives the ruby GC into
  the poisoned heap page. The foreign control flow is causal, and 16 of the 19 surviving nodes are php.
- Reportability caveat: `GC.verify_compaction_references` is a GC debug/verification method, not code
  reachable in normal programs. Crashes in it under adversarial looping are usually treated upstream as
  out of scope. This case is an excellent *demonstration* of cross-language power, but a weak upstream
  bug report.

## Case study 2 (moderate, and reportable): a Ruby control structure triggers a PHP shutdown UAF

- Finding: `php:asan:heap-use-after-free:php_pcre_pce_decref|spl_dual_it_free_storage|zend_objects_store_del`
- Target php, interp mode, reproduced 3/3; minimised 47 -> 10 nodes, 5/5 reruns, fixpoint.
- The use-after-free fires at request shutdown:

```
#0 php_pcre_pce_decref         ext/pcre/php_pcre.c:3137
#1 spl_dual_it_free_storage    ext/spl/spl_iterators.c:2139
#2 zend_objects_store_del      Zend/zend_objects_API.c:200
...
#8 zend_hash_graceful_reverse_destroy  Zend/zend_hash.c:2193
#9 zend_shutdown_executor_values       Zend/zend_execute_API.c:284
```

- Minimal crasher (the crashing construct, inside a ruby-origin `begin/ensure` lifted to php
  `try/finally`):

```php
finally {
    $v41 = 'foo'; $v42 = 'bar'; $v43 = 'baz';
    $v44 = [$v41, $v42, $v43];
    $v45 = (new ArrayIterator($v44));
    $v46 = '/f/';
    $v47 = (new RegexIterator($v45, $v46));
    $v36 = $v47;
}
```

- The surviving ruby-origin nodes are `Try`, `Finally`, and an `Assign`. Minimisation reached a fixpoint
  with them still present: removing the ruby `begin/ensure` wrapper breaks the reproduction. The
  RegexIterator holds a compiled PCRE; the finally-block placement perturbs the shutdown destruction
  order of the global symbol table (`zend_hash_graceful_reverse_destroy` tears globals down in reverse),
  which is the arrangement under which the PCRE cache entry is decref'd after being freed.
- Unlike case study 1, the bug here is a genuine PHP engine fault (RegexIterator/PCRE refcounting at
  shutdown) that is reportable upstream, and the cross-language fragment (a ruby control structure) is
  load-bearing for the reproduction. The signature surfaced only in the pooled arm across the series.
- This is the sweet spot: a real, reportable target-language bug whose discovery and reproduction
  genuinely depended on cross-language material.

## Negative results (kept deliberately)

- **PHP PCRE/SPL UAF, `asan-2h-1` instance.** Same underlying PHP bug as case study 2, but here ablation
  strips all five ruby nodes and five of six js nodes, leaving a php-only core
  (`new RegexIterator(new ArrayIterator([...]), '/Array/')` plus one js node). For this instance the
  foreign material was incidental; the pooled arm simply assembled a crashing php construct. The bug is
  real, but this instance is not evidence of cross-language contribution.
- **PHP DatePeriod null-ptr (`php:ubsan:zend_API.c:...create_date_period_datetime`).** Carries a single
  ruby node out of 21, and the program is a single statement the minimiser cannot reduce at all
  (21 -> 21 nodes). With one foreign node and no ablation leverage, cross-language contribution is
  unproven; treat as incidental.

## Recommendation

Add minimised-origin-survival as a standard post-campaign metric: run `--minimise` on each novel
foreign-composition finding and record the surviving node-origin histogram. That converts the
cross-language claim from correlational (composition + pooled arm + `in_seed`) to causal, and prevents
the roughly 2x over-count that composition alone produces. The reportable-and-causal intersection
(case study 2) is the class worth both filing upstream and citing as evidence the cross-language pool
finds bugs single-language fuzzing does not.
