(function() {
  const slow_args = [1, 2];
  __native_NormalizeElements(slow_args);

  function target(a, b) {
    return a + b;
  }
  function foo() {
    return target.apply(null, slow_args);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(3, foo());
  assertEquals(3, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(3, foo());
  // Because slow_args is not a fast array, TurboFan bails out during
  // ReduceCallOrConstructWithArrayLikeOrSpread without unrolling, falling back
  // to Builtin::kCallWithArrayLike.
  assertOptimized(foo);
})();
