'use strict';
var a = { x:0 };
var b = {};
Object.defineProperty(b, "x", {get: function () {}});

function f(o) {
  return 5 + o.x++;
}

__native_PrepareFunctionForOptimization(f);
try {
  f(a);
  f(b);
} catch (e) {}
__native_OptimizeFunctionOnNextCall(f);
f(a);
