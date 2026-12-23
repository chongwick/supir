function f(foo) {
  var g;
  true ? (g = 0.1) : g |=  null;
  if (null != g) {}
};

__native_PrepareFunctionForOptimization(f);
f(1.4);
f(1.4);
__native_OptimizeFunctionOnNextCall(f);
f(1.4);
