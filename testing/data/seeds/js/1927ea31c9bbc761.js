function f(x) {
  Math.log(Math.min(0.1, Math.abs(x)));
};
__native_PrepareFunctionForOptimization(f);
f(0.1);
f(0.1);
__native_OptimizeFunctionOnNextCall(f);
f(0.1);
