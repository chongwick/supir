function f(a) {
  return [a];
};
__native_PrepareFunctionForOptimization(f);
assertEquals([23], f(23));
assertEquals([42], f(42));
__native_OptimizeFunctionOnNextCall(f);
assertEquals([65], f(65));
