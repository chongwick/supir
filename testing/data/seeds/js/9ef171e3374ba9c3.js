function compare(a, b) {
  return a === b;
};
__native_PrepareFunctionForOptimization(compare);
compare(1.5, 2.5);
__native_OptimizeFunctionOnNextCall(compare);
assertTrue(compare(undefined, undefined));
