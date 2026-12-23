function foo(a) {
  return ((a & 1) == 1) & ((a & 2) == 1);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo(1));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo(1));
