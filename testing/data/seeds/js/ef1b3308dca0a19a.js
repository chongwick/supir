function f(o) {
  function g() {}
  Object.keys(o).forEach(suite => g());
};
__native_PrepareFunctionForOptimization(f);
assertDoesNotThrow(() => f({}));
assertDoesNotThrow(() => f({x: 0}));
__native_OptimizeFunctionOnNextCall(f);
assertDoesNotThrow(() => f({x: 0}));
