function bar() { return foo(); }
function foo() { return __native_IsBeingInterpreted(); }

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);

assertTrue(bar());
assertTrue(bar());
__native_OptimizeFunctionOnNextCall(bar);
assertFalse(bar());
