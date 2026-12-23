function bar(len) {
  return new Array(len);
};
__native_PrepareFunctionForOptimization(bar);
bar(0);
__native_OptimizeFunctionOnNextCall(bar);
bar(0);
