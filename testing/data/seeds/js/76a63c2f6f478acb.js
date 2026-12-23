function test() {
  let x = 1;
  for (let i = 0; i < 1024; i++) {
    x += x;
  }
  return x * 0;
}

__native_PrepareFunctionForOptimization(test);
assertTrue(Number.isNaN(test()));
__native_OptimizeFunctionOnNextCall(test);
assertTrue(Number.isNaN(test()));
