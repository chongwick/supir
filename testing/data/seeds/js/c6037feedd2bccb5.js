var x = Object.prototype;

function f() {
  return x <= x;
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
