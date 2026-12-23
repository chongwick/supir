(function OptimizeAndTestOverflow() {
  function f(x, y) {
    return x - y;
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals(-1n, f(0n, 1n));
  assertEquals(-7n, f(2n, 9n));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(9n, f(14n, 5n));
  assertOptimized(f);
  assertEquals(-(2n ** 63n), f(-(2n ** 62n), 2n ** 62n));
  assertOptimized(f);
  // Re-prepare the function before the first deopt to ensure type feedback is
  // not cleared by an untimely gc.
  __native_PrepareFunctionForOptimization(f);
  assertOptimized(f);
  // CheckedInt64Sub will trigger deopt due to overflow.
  assertEquals(-(2n ** 63n) - 1n, f(-(2n ** 62n + 1n), 2n ** 62n));
  if (__native_Is64Bit()) {
    assertUnoptimized(f);

    assertEquals(-1n, f(0n, 1n));
    assertEquals(-7n, f(2n, 9n));
    __native_OptimizeFunctionOnNextCall(f);
    assertEquals(9n, f(14n, 5n));
    assertOptimized(f);
    // Ensure there is no deopt loop.
    assertEquals(-(2n ** 63n) - 1n, f(-(2n ** 62n + 1n), 2n ** 62n));
    assertOptimized(f);
  }
})();
