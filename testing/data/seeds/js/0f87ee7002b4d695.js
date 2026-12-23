function foo() { return -"0" }
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
assertOptimized(foo);

function bar() { return -"1" }
__native_PrepareFunctionForOptimization(bar);
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
assertOptimized(bar);
