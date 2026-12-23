function h(y) {
  assertEquals(42, y.u);
}
function g() {
  h.apply(0, arguments);
}
function f(x) {
  g({u: x});
};
__native_PrepareFunctionForOptimization(f);
f(42);
f(42);
__native_OptimizeFunctionOnNextCall(f);
f(42);
