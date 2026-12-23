function foo(a) {
  const arr = [0, 1, 2, /*hole*/, a];
  return arr[1];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo(5));
assertEquals(1, foo(5));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo(5));
