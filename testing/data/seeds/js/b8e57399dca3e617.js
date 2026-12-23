function g(dummy, x) {
  var start = "";
  if (x) {
    start = x + ' - ';
  }
  start = start + "array length";
};

function f() {
  gc();
  g([0.1]);
};
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
f();
