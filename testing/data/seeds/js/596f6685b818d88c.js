function test() {
  Math.abs(-NaN).toString();
};
__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
