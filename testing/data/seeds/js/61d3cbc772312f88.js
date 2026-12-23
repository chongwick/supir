function foo(n) {
  // Note that the following StaticAssert relies on the fact that Turbolev will
  // optimize n+0 to n, leading to the comparison being `n == n`, which will
  // then be optimized to `true`.
  __native_TurbofanStaticAssert(n+0 == n);
}

__native_PrepareFunctionForOptimization(foo);
foo(42);

__native_OptimizeFunctionOnNextCall(foo);
foo(42);
assertOptimized(foo);
