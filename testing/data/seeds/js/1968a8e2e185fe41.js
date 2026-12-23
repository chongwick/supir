function foo() {
  return new Array(120 * 1024);
};
__native_PrepareFunctionForOptimization(foo);
foo()[0] = 0.1;
__native_OptimizeFunctionOnNextCall(foo);
foo();
