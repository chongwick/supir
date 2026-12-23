function test() {
  const a = [[1, 2, 3]];
  for (let i = 0; i < 5; i++) {
    a.sort(Array);
    __native_OptimizeOsr();
  }
}
__native_PrepareFunctionForOptimization(test);
test();
