function foo(a) {
  return (a >>> 2) >= 0;
}
__native_PrepareFunctionForOptimization(foo);
assertTrue(foo(100));
__native_OptimizeMaglevOnNextCall(foo);
assertTrue(foo(100));
