"use strict";

function f(v) {
  __native_DeoptimizeFunction(test);
  return 153;
}

function test() {
  var o = {};
  var q = "q";
  o.__defineSetter__(q, f);
  assertEquals(1, o[q] = 1);
}

__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
