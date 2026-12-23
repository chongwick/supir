function foo() {
  return 'x'[0];
};
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("x", foo());
