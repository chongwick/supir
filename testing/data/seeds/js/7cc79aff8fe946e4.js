function f(n) {
  return [0].indexOf(n - n + 0);
};
__native_PrepareFunctionForOptimization(f);
assertEquals(0, f(.1));
assertEquals(0, f(.1));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(0, f(.1));
