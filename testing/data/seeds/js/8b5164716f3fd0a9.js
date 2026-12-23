function foo(o) {
  return o[0];
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo({}));
Array.prototype[0] = 0;
assertEquals(undefined, foo({}));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo({}));
