function foo(deopt) {
  for (let i = 0; i < 5; i++) {
    __native_OptimizeOsr();
    const x = i ?? 10;

    // We want this allocation to be created during PostOptimizerPhase
    const p = Promise.resolve(x);
    // Deoptimize with an unanalyzed InlinedAllocation in the frame state
    if (deopt) {
      function inner() {} // Need an unanalyzed allocation!
      __native_DeoptimizeNow();
    }
    // We need an escape
    if (p === 123) return p;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(false);
foo(true);
