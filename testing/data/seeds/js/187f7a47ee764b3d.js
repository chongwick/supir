function foo(a) {}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
gc();
foo();
assertOptimized(foo);
