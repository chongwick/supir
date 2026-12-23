function foo(...args) {
  return Array.isArray(args);
};
__native_PrepareFunctionForOptimization(foo);
assertTrue(foo());
assertTrue(foo());
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo());
