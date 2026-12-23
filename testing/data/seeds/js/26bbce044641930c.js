function foo(a) {
  "use strict";
  if (a) return arguments[1];
}

__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(false);
__native_OptimizeFunctionOnNextCall(foo);
foo(true, 1);
__native_PrepareFunctionForOptimization(foo);
foo(true, 1);
__native_OptimizeFunctionOnNextCall(foo);
foo(false);
foo(true, 1);
assertOptimized(foo);
