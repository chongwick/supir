function f(x) { return 1 / Math.min(1, x); }

__native_PrepareFunctionForOptimization(f);
for (var i = 0; i < 5; ++i) f(1);
__native_OptimizeFunctionOnNextCall(f);

assertEquals(-Infinity, f(-0));
