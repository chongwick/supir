function f(a, b, c, d, e) {
  if (a && (b, c ? d() : e())) return 0;
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
