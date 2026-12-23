(function OptimizeAndTestDivZero() {
  function f(x, y) {
    return x / y;
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals(0n, f(0n, 1n));
  assertEquals(-3n, f(-32n, 9n));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(2n, f(14n, 5n));
  assertOptimized(f);
  // Re-prepare the function before the first deopt to ensure type feedback is
  // not cleared by an untimely gc.
  __native_PrepareFunctionForOptimization(f);
  assertOptimized(f);
  // CheckedInt64Div will trigger deopt due to divide-by-zero.
  assertThrows(() => f(42n, 0n), RangeError);
  if (__native_Is64Bit()) {
    assertUnoptimized(f);

    assertEquals(0n, f(0n, 1n));
    assertEquals(-3n, f(-32n, 9n));
    __native_OptimizeFunctionOnNextCall(f);
    assertEquals(2n, f(14n, 5n));
    assertOptimized(f);
    // Ensure there is no deopt loop.
    assertThrows(() => f(42n, 0n), RangeError);
    assertOptimized(f);
  }
})();

(function OptimizeAndTestOverflow() {
  function f(x, y) {
    return x / y;
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals(0n, f(0n, 1n));
  assertEquals(-3n, f(-32n, 9n));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(2n, f(14n, 5n));
  assertOptimized(f);
  assertEquals(-(2n ** 63n), f(-(2n ** 63n), 1n));
  assertOptimized(f);
  // Re-prepare the function before the first deopt to ensure type feedback is
  // not cleared by an umtimely gc.
  __native_PrepareFunctionForOptimization(f);
  assertOptimized(f);
  // CheckedInt64Div will trigger deopt due to overflow.
  assertEquals(2n ** 63n, f(-(2n ** 63n), -1n));
  if (__native_Is64Bit()) {
    assertUnoptimized(f);

  assertEquals(0n, f(0n, 1n));
  assertEquals(-3n, f(-32n, 9n));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(2n, f(14n, 5n));
    assertOptimized(f);
    // Ensure there is no deopt loop.
    assertEquals(2n ** 63n, f(-(2n ** 63n), -1n));
    assertOptimized(f);
  }
})();
