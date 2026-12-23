function TestMultiply(a, b) {
  return a * b;
}

function OptimizeAndTest(fn) {
  __native_PrepareFunctionForOptimization(fn);
  assertEquals(12n, fn(3n, 4n));
  assertEquals(30n, fn(5n, 6n));
  __native_OptimizeFunctionOnNextCall(fn);
  assertEquals(56n, fn(7n, 8n));
  assertOptimized(fn);
  assertEquals(56, fn(7, 8));
  assertUnoptimized(fn);
}

OptimizeAndTest(TestMultiply);
