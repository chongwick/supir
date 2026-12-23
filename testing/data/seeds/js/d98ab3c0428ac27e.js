function foo(x) {
  return 1 + (1 == 0 && undefined);
};
__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(false);
__native_OptimizeFunctionOnNextCall(foo);
foo(true);
