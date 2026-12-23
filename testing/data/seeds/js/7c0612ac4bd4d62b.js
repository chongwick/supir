function foo(n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    for (let j = 0; j < n; j++) {
      s += j;
    }
  }
  return s;
}

__native_PrepareFunctionForOptimization(foo);
foo(10);

__native_OptimizeFunctionOnNextCall(foo);
foo(10);
assertOptimized(foo);
