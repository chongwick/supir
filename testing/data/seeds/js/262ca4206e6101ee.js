function foo(val) {
  return -1 >>> val;
}
__native_PrepareFunctionForOptimization(foo);
foo(0);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(4294967295, foo(0));
