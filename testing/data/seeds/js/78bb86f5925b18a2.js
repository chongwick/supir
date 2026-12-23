function test() {
  try {
    [].foo();
  } catch (e) {
    return e.message;
  }
};
__native_PrepareFunctionForOptimization(test);
assertEquals("[].foo is not a function", test());
__native_OptimizeFunctionOnNextCall(test);
assertEquals("[].foo is not a function", test());
