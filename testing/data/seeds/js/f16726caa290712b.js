function callback() {
  "use strict"
}

function foo(x) {
  // array.forEach with an untagged `this` arg and no receiver conversion should
  // compile successfully.
  x = x << 1;
  [""].forEach(callback, x);
}

__native_PrepareFunctionForOptimization(callback);
__native_PrepareFunctionForOptimization(foo);
foo(0);
foo(0);
__native_OptimizeFunctionOnNextCall(foo);
foo(0);
