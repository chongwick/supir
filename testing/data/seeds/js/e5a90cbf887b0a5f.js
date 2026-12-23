function foo(a, b) {
  return a % b;
}
__native_PrepareFunctionForOptimization(foo);
foo(2, 1);
foo(2, 1);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-0, foo(-2, 1));
