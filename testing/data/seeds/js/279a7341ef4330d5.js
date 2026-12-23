function foo() {
  return +({} + 1);
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo());
assertEquals(NaN, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo());
