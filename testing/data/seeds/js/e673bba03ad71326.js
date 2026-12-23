"use strict";

function C() {}
function nop() {}

function alwaysThrows(x) {
  if (x) throw 1;
  throw x.a + x.b + x.c + x.d + x.e + x.f + x.g + x.h;
}

function inner(ctor, fn) {
  fn(1);
  while (ctor) {
    new ctor(...arguments);
    Reflect.construct(0, arguments);
  }
}

function outer(ctor) {
  inner(ctor, alwaysThrows);
}

__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(nop);
__native_PrepareFunctionForOptimization(alwaysThrows);
__native_PrepareFunctionForOptimization(inner);
__native_PrepareFunctionForOptimization(outer);

assertThrows(() => inner(C, nop), TypeError);
assertThrows(() => outer(C));

__native_OptimizeFunctionOnNextCall(outer);
assertThrows(() => outer(C));

function ext() {}
__native_NeverOptimizeFunction(ext);

function cand1(a, b, c, d, e, f, o) {
  if (a && b && c && d && e && f) return delete o[a];
  return delete o[b];
}

function cand2() {
  ext(); ext(); ext(); ext(); ext();
  return __native_IsBeingInterpreted();
}

function caller(a, b, c, d, e, f, o) {
  ext();
  const r2 = cand2();
  ext();
  const r1 = cand1(a, b, c, d, e, f, o);
  return r1 ? r2 : true;
}

const obj = {};
__native_PrepareFunctionForOptimization(cand1);
__native_PrepareFunctionForOptimization(cand2);
__native_PrepareFunctionForOptimization(caller);
assertTrue(caller(1, 2, true, true, true, true, obj));
assertTrue(caller(0, 2, true, true, true, true, obj));
__native_OptimizeFunctionOnNextCall(caller);
assertFalse(caller(1, 2, true, true, true, true, obj));
