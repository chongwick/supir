function bar() { return new Array(); }
__native_PrepareFunctionForOptimization(bar);
bar();
bar();
__native_OptimizeFunctionOnNextCall(bar);
a = bar();
function foo(len) { return new Array(len); }
__native_PrepareFunctionForOptimization(foo);
foo(0);
foo(0);
__native_PrepareFunctionForOptimization(bar);
__native_OptimizeFunctionOnNextCall(bar);
foo(0);
