function foo(x) {
  return (x ? NaN : 0.2) + 0.1;
};
__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(false);
__native_OptimizeFunctionOnNextCall(foo);
foo(false);
