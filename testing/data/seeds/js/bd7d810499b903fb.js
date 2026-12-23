(function() {
  function foo(x) {
    if (Math.min(x * -2, -1) == -2) return 0;
    return 1;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo(1));
  assertEquals(1, foo(2));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(1));
  assertEquals(1, foo(2));
  assertOptimized(foo);
  // Now `foo` should stay optimized even if `x * -2` would produce `-0`.
  assertEquals(1, foo(0));
  assertOptimized(foo);
})();

// Test that NumberMin properly handles 64-bit comparisons.
(function() {
  function foo(x) {
    x = x|0;
    return Math.min(x - 1, x + 1);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(-Math.pow(2, 31) - 1, foo(-Math.pow(2, 31)));
  assertEquals(Math.pow(2, 31) - 2, foo(Math.pow(2, 31) - 1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(-Math.pow(2, 31) - 1, foo(-Math.pow(2, 31)));
  assertEquals(Math.pow(2, 31) - 2, foo(Math.pow(2, 31) - 1));
})();
