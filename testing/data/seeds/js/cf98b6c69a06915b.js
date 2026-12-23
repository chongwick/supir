var x = 42;
function bar(s, t, u, v) { return x + s; }
function foo(s, t) { return bar(s); }

__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42 + 12, foo(12));
