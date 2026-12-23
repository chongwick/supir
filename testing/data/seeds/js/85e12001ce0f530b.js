"use strict";

function bar() {
  try {
    unref;
  } catch (e) {
    return 1 instanceof TypeError && unref();  // Call in tail position!
  }
}

function foo() {
  return bar();  // Call in tail position!
};
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo();
