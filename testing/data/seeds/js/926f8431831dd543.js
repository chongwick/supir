function foo() {
  return [...[, -Infinity]];
};
__native_PrepareFunctionForOptimization(foo);
foo()[0];
foo()[0];
__native_OptimizeFunctionOnNextCall(foo);
foo()[0];
