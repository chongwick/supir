(function() {
  function foo(x) {
    return Math.abs(Math.trunc(x * -2));
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(2, foo(1));
  assertEquals(4, foo(2));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(2, foo(1));
  assertEquals(4, foo(2));
  assertOptimized(foo);
  // Now `foo` should stay optimized even if `x * -2` would produce `-0`.
  assertEquals(0, foo(0));
  assertOptimized(foo);
})();
