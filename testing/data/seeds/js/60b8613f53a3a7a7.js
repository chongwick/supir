function test(i) {
  // Overwrite random parts of the transcendental cache.
  Math.sin(i / 1779 * Math.PI);
  // Check whether the first cache line has been accidentally overwritten
  // with incorrect key.
  assertEquals(0, Math.sin(0));
};
__native_PrepareFunctionForOptimization(test);
for (i = 0; i < 10000; ++i) {
  test(i);
  if (i == 0) __native_OptimizeFunctionOnNextCall(test);
}
