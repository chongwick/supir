(function TestDeoptOnCachedArrayTransition() {
  gc();
  function make() {
    return [1, 2];
  }
  __native_PrepareFunctionForOptimization(make);

  let a = make();
  assertTrue(__native_HasSmiElements(a));
  make();
  __native_OptimizeFunctionOnNextCall(make);
  let b = make();
  assertTrue(__native_HasSmiElements(b));
  if (!isNeverOptimizeLiteMode() && !isNeverOptimize()) {
    assertOptimized(make);
  }

  // Transitioning `a` (allocated before optimization) updates the
  // AllocationSite via AllocationSiteCache and triggers dependent code deopt.
  a[0] = 1.5;
  assertTrue(__native_HasDoubleElements(a));
  if (!isNeverOptimizeLiteMode() && !isNeverOptimize()) {
    assertUnoptimized(make);
  }

  let c = make();
  assertTrue(__native_HasDoubleElements(c));
})();
