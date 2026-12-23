(function OptimizeAndTest() {
  function fn(a, b) {
    return a % b;
  }

  __native_PrepareFunctionForOptimization(fn);
  assertEquals(3n, fn(3n, 4n));
  assertEquals(0n, fn(3n, 1n));
  assertEquals(2n, fn(2n ** 64n, 7n));

  __native_OptimizeFunctionOnNextCall(fn);
  assertEquals(3n, fn(3n, 4n));
  assertEquals(0n, fn(3n, 1n));
  assertEquals(-5n, fn(-32n, 9n));
  assertEquals(2n, fn(2n ** 64n, 7n));
  assertOptimized(fn);

  assertEquals(4, fn(32, 7));
  assertUnoptimized(fn);
})();

(function OptimizeAndTestDivZero() {
  function fn(a, b) {
    return a % b;
  }

  __native_PrepareFunctionForOptimization(fn);
  assertEquals(3n, fn(3n, 4n));
  assertEquals(2n, fn(2n ** 64n, 7n));

  __native_OptimizeFunctionOnNextCall(fn);
  assertEquals(2n, fn(2n ** 64n, 7n));
  assertOptimized(fn);

  assertThrows(() => fn(3n, 0n), RangeError);
  assertUnoptimized(fn);
})();
