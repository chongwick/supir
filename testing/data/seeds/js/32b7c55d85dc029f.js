function foo(i) {
  const b = i <= i;
  return 0 + b;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo(5));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo(5));
