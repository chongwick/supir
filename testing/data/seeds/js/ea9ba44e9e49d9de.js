function foo(x) { Math.round(x); }
__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(2);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(function() { foo(Symbol()) }, TypeError);
