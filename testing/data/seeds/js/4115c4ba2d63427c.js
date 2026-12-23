'use strict';

function inner() {
  return arguments;
}

function outer() {
  let phi = 1.17;
  for (let i = 0; i < 42; i++) {
    phi = phi + 33.672;
  }
  return inner(phi);
}

__native_PrepareFunctionForOptimization(inner);
__native_PrepareFunctionForOptimization(outer);
outer();
outer();

__native_OptimizeMaglevOnNextCall(outer);
outer();
