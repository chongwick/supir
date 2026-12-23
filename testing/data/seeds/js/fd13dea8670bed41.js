function foo(k, p) {
  for (var i = 0; i < 1; i++) {
    p = Math.min(p, i);
  }
  m = Math.floor((k | 0) / p);
};
__native_PrepareFunctionForOptimization(foo);
foo(0, 1);
foo(0, 1);
__native_OptimizeFunctionOnNextCall(foo);
foo(0, 1);
