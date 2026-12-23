"use strict";

function foo(f) {
  return f.apply(this, arguments);
};
__native_PrepareFunctionForOptimization(foo);
function bar() {}

foo(bar);
__native_OptimizeFunctionOnNextCall(foo);
foo(bar);
