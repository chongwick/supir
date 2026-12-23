function foo(x) {
  return (x ? true : "7") >>> 0;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo(1));
assertEquals(1, foo(1));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(7, foo(0));
