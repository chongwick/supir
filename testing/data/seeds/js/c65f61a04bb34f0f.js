function f(a) {  // First parameter is tagged.
  var n = 1 + a;
}

function g() {
  f();
  var d = {x: f()};
  return [d];
};
__native_PrepareFunctionForOptimization(g);
g();
g();
__native_OptimizeFunctionOnNextCall(g);
g();
