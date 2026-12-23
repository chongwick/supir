function bar() { return 0/0 && 1; }
__native_PrepareFunctionForOptimization(bar);
assertEquals(NaN, bar());
__native_OptimizeFunctionOnNextCall(bar);
assertEquals(NaN, bar());

function foo() { return 0/0 || 1; }
__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo());
