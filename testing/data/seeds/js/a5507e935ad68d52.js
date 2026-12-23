function foo() {
  return Number.isNaN();
};
__native_PrepareFunctionForOptimization(foo);
assertFalse(foo());
assertFalse(foo());
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo());
