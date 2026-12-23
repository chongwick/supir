"use strict";

function h() {
  var stack = new Error('boom').stack;
  print(stack);
  __native_DeoptimizeFunction(f1);
  __native_DeoptimizeFunction(f2);
  __native_DeoptimizeFunction(f3);
  __native_DeoptimizeFunction(g);
  __native_DeoptimizeFunction(h);
  return 1;
}
__native_NeverOptimizeFunction(h);

function g(v) {
  return h();
}


function f1() {
  var o = {};
  o.__defineGetter__('p', g);
  o.p;
};
__native_PrepareFunctionForOptimization(f1);
f1();
f1();
__native_OptimizeFunctionOnNextCall(f1);
f1();


function f2() {
  var o = {};
  o.__defineSetter__('q', g);
  o.q = 1;
};
__native_PrepareFunctionForOptimization(f2);
f2();
f2();
__native_OptimizeFunctionOnNextCall(f2);
f2();


function A() {
  return h();
}

function f3() {
  new A();
};
__native_PrepareFunctionForOptimization(f3);
f3();
f3();
__native_OptimizeFunctionOnNextCall(f3);
f3();
