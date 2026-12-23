function c(x) {
  undefined.boom();
}

function f() {
  return new c();
}

function g() {
  f();
};
__native_PrepareFunctionForOptimization(g);
assertThrows("g()", TypeError);
assertThrows("g()", TypeError);
__native_OptimizeFunctionOnNextCall(g);
assertThrows("g()", TypeError);
