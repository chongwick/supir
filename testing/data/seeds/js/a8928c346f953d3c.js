function f(v) {
  return [0.0, 0.1, 0.2, v];
};
__native_PrepareFunctionForOptimization(f);
assertEquals([0.0, 0.1, 0.2, NaN], f(NaN));
assertEquals([0.0, 0.1, 0.2, NaN], f(NaN));
__native_OptimizeFunctionOnNextCall(f);
assertEquals([0.0, 0.1, 0.2, undefined], f(undefined));
