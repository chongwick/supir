"use strict";

function f() {
  __native_DeoptimizeNow();
  let x = 23;
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();
