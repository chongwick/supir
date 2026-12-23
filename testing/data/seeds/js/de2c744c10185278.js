"use strict";

function test(expected, func) {
  __native_PrepareFunctionForOptimization(func);
  assertEquals(expected, func());
  __native_PrepareFunctionForOptimization(func);
  assertEquals(expected, func());
  __native_PrepareFunctionForOptimization(func);
  assertEquals(expected, func());
}

function bar() {
  var result;
  {
    let sum = 0;
    for (let i = 0; i < 90; i++) {
      sum += i;
      if (i == 45) __native_OptimizeOsr();
    }
    result = sum;
  }
  return result;
}
__native_PrepareFunctionForOptimization(bar);

test(4005, bar);

function baz() {
  let sum = 0;
  for (let i = 0; i < 2; i++) {
    __native_PrepareFunctionForOptimization(baz);
    sum = 2;
    __native_OptimizeOsr();
  }
  return sum;
}

test(2, baz);

function qux() {
  var result = 0;
  for (let i = 0; i < 2; i++) {
    __native_PrepareFunctionForOptimization(qux);
    result = i;
    __native_OptimizeOsr();
  }
  return result;
}

test(1, qux);

function nux() {
  var result = 0;
  for (let i = 0; i < 2; i++) {
    {
      __native_PrepareFunctionForOptimization(nux);
      let sum = i;
      __native_OptimizeOsr();
      result = sum;
    }
  }
  return result;
}

test(1, nux);

function blo() {
  var result;
  {
    let sum = 0;
    for (let i = 0; i < 90; i++) {
      sum += i;
      if (i == 45) __native_OptimizeOsr();
    }
    result = ret;
    function ret() {
      return sum;
    }
  }
  return result;
}
__native_PrepareFunctionForOptimization(blo);

test(4005, blo());
