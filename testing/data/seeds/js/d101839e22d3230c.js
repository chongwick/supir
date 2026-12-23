function foo(a) {
  return a[0];
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo(x => x));
assertEquals(undefined, foo({}));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(x => x));
