function test() {
  assertEquals("Infinity", String(Math.pow(Infinity, 0.5)));
  assertEquals(0, Math.pow(Infinity, -0.5));

  assertEquals("Infinity", String(Math.pow(-Infinity, 0.5)));
  assertEquals(0, Math.pow(-Infinity, -0.5));
};
__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
