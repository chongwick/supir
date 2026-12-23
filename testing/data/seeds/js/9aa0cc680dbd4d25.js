__native_NeverOptimizeFunction(h);
function h(x) { return x; }
function g(x) { return h(x); }
function f(x) { return g(x); }

__native_PrepareFunctionForOptimization(g);
__native_PrepareFunctionForOptimization(f);
assertEquals(42, f(42));
assertEquals(42, f(42));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(42, f(42));
assertOptimized(f);
