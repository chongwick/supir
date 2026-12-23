function f(v) {
  return v.length;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(4, f("test"));
assertEquals(4, f("test"));
assertEquals(undefined, f(true));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(undefined, f(true));
