const a = 1.1;
const b = null;

function f(x) { return -0 == (x ? a : b); }
__native_PrepareFunctionForOptimization(f);
assertEquals(false, f(true));
assertEquals(false, f(true));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(false, f(false));
