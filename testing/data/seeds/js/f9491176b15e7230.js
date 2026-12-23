function foo(b) {
  return (1 / (b ? 0 : -0)) < 0;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(false, foo(true));
assertEquals(true, foo(false));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(true, foo(false));
