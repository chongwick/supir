function test(n) {
  const lim = n | 0;
  for (let i = 0; i < lim; i++) {
    __native_AssertPeeled();
  }
  for (let j = 0; j < lim; j++) {
    __native_AssertNotPeeled();
  }
  return lim;
}

__native_PrepareFunctionForOptimization(test);
assertEquals(10, test(10));
assertEquals(10, test(10));
__native_OptimizeFunctionOnNextCall(test);
assertEquals(0, test(0));
assertEquals(10, test(10));
assertOptimized(test);
