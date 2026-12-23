function foo(n) {
  return n + -0.0;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo(undefined));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(NaN, foo(undefined));
