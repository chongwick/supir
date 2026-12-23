var v = 1e9;
function f() { return Math.floor(v / 10); }
__native_PrepareFunctionForOptimization(f);
assertEquals(1e8, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1e8, f());
