function foo(n) {
  __native_TurbofanStaticAssert(n+1 == n);
}

__native_PrepareFunctionForOptimization(foo);
foo(42);

__native_OptimizeFunctionOnNextCall(foo);
foo(42);
assertOptimized(foo);
