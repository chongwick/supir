function f() {
  return [...[, /*hole*/ 2.3]];
};
__native_PrepareFunctionForOptimization(f);
assertEquals(undefined, f()[0]);
assertEquals(undefined, f()[0]);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(undefined, f()[0]);
