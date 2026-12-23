function TestNegate() {
  assertEquals(0n, -0n);

  const x = 15n;
  assertEquals(-15n, -x);
  assertEquals(15n, - -x);
  assertEquals(30n, -(-x + -x));
}

function OptimizeAndTest(fn) {
  __native_PrepareFunctionForOptimization(fn);
  fn();
  fn();
  __native_OptimizeFunctionOnNextCall(fn);
  fn();
  assertOptimized(fn);
  fn();
}

OptimizeAndTest(TestNegate);
