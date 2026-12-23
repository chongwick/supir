"use strict";

function* foo() {}
function bar() { return foo.call(5); }

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
bar();

__native_OptimizeFunctionOnNextCall(bar);
bar();
