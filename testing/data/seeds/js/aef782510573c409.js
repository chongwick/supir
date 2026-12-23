function bar() {
  var radix = 10;
  return 21 / radix | 0;
};
__native_PrepareFunctionForOptimization(bar);
assertEquals(2, bar());
assertEquals(2, bar());
__native_OptimizeFunctionOnNextCall(bar);
assertEquals(2, bar());
