function f() {
  var a = new Set().values();
  a.outOfObjectProperty = undefined;
  __native_DeoptimizeNow();
  return !a;
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
