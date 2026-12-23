"use strict";
function f1(d) {
  return 1 + f2(f3(d));
};
__native_PrepareFunctionForOptimization(f1);
function f2(v) {
  return v;
}

function f3(d) {
  if (d) __native_DeoptimizeFunction(f1);
  return 2;
}

__native_NeverOptimizeFunction(f3);

f1(false);
f1(false);
__native_OptimizeFunctionOnNextCall(f1);
assertEquals(3, f1(true));
