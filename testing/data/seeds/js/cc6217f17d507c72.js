"use strict";

function f(x) {
  return x;
}

function g(x) {
  return false ? 0 : f(x, 1);
}

function h(x) {
  var z = g(x, 1);
  return z + 1;
};
__native_PrepareFunctionForOptimization(h);

h(1);
h(1);
__native_OptimizeFunctionOnNextCall(h);
h("a");
