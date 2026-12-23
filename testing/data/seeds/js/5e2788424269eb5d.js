function foo() { __native_ToLength(42n) }
__native_PrepareFunctionForOptimization(foo);
assertThrows(foo, TypeError);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo, TypeError);
