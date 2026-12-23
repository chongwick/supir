function f(n) {
  return Array(n);
}

__native_PrepareFunctionForOptimization(f);
f(1);
f(2);
__native_OptimizeFunctionOnNextCall(f);
f(3);
assertOptimized(f);
assertEquals(100000, f(100000).length);
assertUnoptimized(f);

__native_OptimizeFunctionOnNextCall(f);
f(3);
assertOptimized(f);
assertEquals(100000, f(100000).length);
assertOptimized(f);
