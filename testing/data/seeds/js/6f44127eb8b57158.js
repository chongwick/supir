"use strict";

function deopt_function(func) {
  __native_DeoptimizeFunction(func);
}

function f(x) {
  return deopt_function(h);
}

function g(x) {
  return f(x, 1);
}

function h(x) {
  g(x, 1);
};
__native_PrepareFunctionForOptimization(h);
__native_NeverOptimizeFunction(deopt_function);

h(1);
h(1);
__native_OptimizeFunctionOnNextCall(h);
h(1);
