function f() {
  return 1 >> Boolean.constructor + 1;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(1, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1, f());
