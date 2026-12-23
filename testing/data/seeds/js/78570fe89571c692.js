function foo(t) { return 'a'.concat(t); }

__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
foo(1);
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo(1);
assertOptimized(foo);
