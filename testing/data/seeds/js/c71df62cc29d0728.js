function foo(x) {
  if (x === undefined) return;
  while (true) {
    while (1 || 2) { }
    f();
  }
}
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo();
