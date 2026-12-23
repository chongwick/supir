function foo(trigger) {
  return Object.is((trigger ? -0 : 0) - 0, -0);
};
__native_PrepareFunctionForOptimization(foo);
assertFalse(foo(false));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(true));
