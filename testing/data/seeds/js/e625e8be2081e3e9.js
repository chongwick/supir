function foo(x) { Math.fround(x); }
__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(2);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(function() { foo(Symbol()) }, TypeError);
