function f(i) {
  return "abc"[i];
};
__native_PrepareFunctionForOptimization(f);
f("length");
f("length");
__native_OptimizeFunctionOnNextCall(f);
f("length");
