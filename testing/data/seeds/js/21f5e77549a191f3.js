function test(x) {
  [x, , ];
};
__native_PrepareFunctionForOptimization(test);
test(0);
test(0);
__native_OptimizeFunctionOnNextCall(test);
test(0);
