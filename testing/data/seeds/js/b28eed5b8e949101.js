function foo(n, x) {
  for (var i = 0; i < n; i++) {
    x = 1 << 31 - i;
  }
}
__native_PrepareFunctionForOptimization(foo);
foo(1, 1);
__native_OptimizeFunctionOnNextCall(foo);
foo();
