function test() {
  let a, b;
  [a, b] = [1, 2];
  return a + b;
}

__native_PrepareFunctionForOptimization(test);
test();
__native_OptimizeFunctionOnNextCall(test);
test();
