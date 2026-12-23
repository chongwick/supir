function foo(x, y) {
  return (y < x) - (x < x);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo(9));
assertEquals(0, foo(9));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(0, foo(9));
