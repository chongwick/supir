var x = {};
x = {};
function f() {
  var y = {b: -1.5};
  x.b = 1;
  0 <= y.b;
}
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
