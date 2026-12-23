"use strict";

function foo() {
  var result;
  {
    let sum = 0;
    for (var i = 0; i < 100; i++) {
      if (i == 50) __native_OptimizeOsr();
      sum += i;
    }
    result = ret;
    function ret() {
      return sum;
    }
  }
  return result;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(4950, foo()());
__native_PrepareFunctionForOptimization(foo);
assertEquals(4950, foo()());
__native_PrepareFunctionForOptimization(foo);
assertEquals(4950, foo()());
