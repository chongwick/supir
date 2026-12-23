function f(foo) {
  var g;
  true ? (g = foo + 0) : g = null;
  if (null != g) {}
};

__native_PrepareFunctionForOptimization(f);
f(1.4);
f(1.4);
__native_OptimizeFunctionOnNextCall(f);
f(1.4);
