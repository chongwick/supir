function bar(a) { a[0](true); }
function foo(a) { return bar(1); }
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(function() {bar([foo])}, TypeError);
