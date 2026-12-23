function f(o) { return o.x(17); }

let o = { y : 42, x : function(a) { return a + this.y; } };
__native_NeverOptimizeFunction(o.x);

__native_PrepareFunctionForOptimization(f);
assertEquals(59, f(o));
assertEquals(59, f(o));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(59, f(o));
assertOptimized(f);
