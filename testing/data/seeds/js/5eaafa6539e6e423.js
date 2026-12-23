function f() {
  return arguments.length;
};
__native_PrepareFunctionForOptimization(f);
var a = [];
__native_OptimizeFunctionOnNextCall(f);
a.length = 81832;
f(...a);
