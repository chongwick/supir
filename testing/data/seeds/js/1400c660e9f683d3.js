function test() {
  for (var i = 0; i< 10; i++) {
    if (i <= NaN) {
      throw 0;
    }
  }
}

__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
