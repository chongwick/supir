function f(a, b, c, d) {
  return [a, ...(__native_DeoptimizeNow(), [b, c]), d];
};
__native_PrepareFunctionForOptimization(f);
assertEquals([1, 2, 3, 4], f(1, 2, 3, 4));
assertEquals([1, 2, 3, 4], f(1, 2, 3, 4));
__native_OptimizeFunctionOnNextCall(f);
assertEquals([1, 2, 3, 4], f(1, 2, 3, 4));
