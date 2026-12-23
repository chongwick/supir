'use strict';

function callee(unused) {
  var x = {};
}

function caller() {
  callee(1);
}

__native_PrepareFunctionForOptimization(callee);
__native_PrepareFunctionForOptimization(caller);
caller();
caller();

__native_OptimizeFunctionOnNextCall(callee);
callee(1);

__native_OptimizeMaglevOnNextCall(caller);
caller();
