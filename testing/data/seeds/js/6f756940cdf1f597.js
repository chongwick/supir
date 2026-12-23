var global = new Object(3);
function f() {
  global[0] = global[0] >>> 15.5;
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
