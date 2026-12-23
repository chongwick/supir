function foo(n) {
  return -n;
}

__native_PrepareFunctionForOptimization(foo);
assertSame(-5, foo(5));
assertSame(-5, foo(5));
__native_OptimizeFunctionOnNextCall(foo);
assertSame(-0, foo(0));
