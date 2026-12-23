function f(a) {
  return (a >>> 1073741824) + -3;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(-3, f(0));
assertEquals(-2, f(1));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(4294967291, f(-2));
