'use strict';

function foo(obj, ...args) {
  obj['apply'](...args);
}

var x = 0;

function bar() {
  try {
    this.x;
  } catch (e) {
    x++;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(bar);

__native_OptimizeMaglevOnNextCall(foo);
foo(bar);

assertEquals(2, x);
