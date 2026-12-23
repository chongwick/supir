function foo(i) {
  return i % 2 | 0;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(-1, foo(-1));
assertEquals(-1, foo(-1));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-1, foo(-1));
