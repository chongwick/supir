function f() {
  var count = "";
  count[0]--;
};
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
