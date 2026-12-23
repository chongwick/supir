function foo() {
  return 'x'[1];
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
