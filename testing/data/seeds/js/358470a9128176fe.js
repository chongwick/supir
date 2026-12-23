var x = 42;
function foo(s) { return x + s; }
function bar(s, t) { return foo(s, t, 13); }

__native_PrepareFunctionForOptimization(bar);
__native_OptimizeFunctionOnNextCall(bar);
assertEquals(42 + 12, bar(12));
