function f(x, y) { return x + y; }

__native_PrepareFunctionForOptimization(f);
assertEquals(1, f(0, 1));
assertEquals(5, f(2, 3));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(9, f(4, 5));
assertOptimized(f);
