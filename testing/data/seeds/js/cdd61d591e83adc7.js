const holder = {};

function uncalled() {}

function* gen(exit1, exit2) {
  // Missing along the outer loop's backedge after resuming inside the loop,
  // which triggers a revisit of the outer loop in escape analysis.
  let outer_obj = {};

  for (let i = 0; i < 1; i++) {
    // Folds to an unconditional deopt once `holder.deopt = true` is set,
    // leaving the inner resumable loop with only its backedge predecessor.
    if (holder.deopt) uncalled();

    while (true) {
      if (exit1) break;
      yield;
      let obj = {f: 1};
      if (exit2) break;
      obj.f = {};
    }
  }
}

__native_PrepareFunctionForOptimization(gen);
let g = gen(false, false);
assertEquals({value: undefined, done: false}, g.next());
assertEquals({value: undefined, done: false}, g.next());

g = gen(false, true);
assertEquals({value: undefined, done: false}, g.next());
assertEquals({value: undefined, done: true}, g.next());

let suspended = gen(false, true);
assertEquals({value: undefined, done: false}, suspended.next());

holder.deopt = true;

__native_OptimizeFunctionOnNextCall(gen);
gen(false, false);
assertEquals({value: undefined, done: true}, suspended.next());
