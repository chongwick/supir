function f(a, b, c) {
  "use strict";
  return Reflect.set({});
}

// The {g} function is compiled using Ignition.
// 1) The call to {f} requires arguments adaptation.
// 2) The call to {f} is not in tail position.
;
__native_PrepareFunctionForOptimization(f);
function g() {
  return f() + '-no-tail';
}

assertEquals("true-no-tail", g());
__native_OptimizeFunctionOnNextCall(f);
assertEquals("true-no-tail", g());
