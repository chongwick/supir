function f() {
  var v = arguments[0];
}
function g() {
  f();
};
__native_PrepareFunctionForOptimization(g);
g();
g();
__native_OptimizeFunctionOnNextCall(g);
g();
