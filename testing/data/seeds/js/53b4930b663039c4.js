"use strict";

var B = class extends Int32Array {};

function f(b) {
  if (b) {
    null instanceof B;
  }
};
__native_PrepareFunctionForOptimization(f);
f();
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();

function f2() {
  return new B();
};
__native_PrepareFunctionForOptimization(f2);
__native_OptimizeFunctionOnNextCall(f2);
f2();
