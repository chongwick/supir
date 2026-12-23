'use strict';

function bar () {};

function foo() {
  let n = 0;
  n++;
  bar.apply(n);
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
