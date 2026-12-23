function test() {
  let a, b;
  [a, b] = [1, 2];
  return a + b;
}

__native_PrepareFunctionForOptimization(test);
assertEquals(3, test());
__native_OptimizeFunctionOnNextCall(test);
assertEquals(3, test());
