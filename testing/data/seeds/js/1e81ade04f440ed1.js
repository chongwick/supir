function foo(i) { return String.fromCharCode(i); }
__native_PrepareFunctionForOptimization(foo);
foo(33);
foo(33);
__native_OptimizeFunctionOnNextCall(foo);
foo(33.3);
assertOptimized(foo);
