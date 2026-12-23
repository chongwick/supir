function test() {
  let sum = 0;
  for (let i = 0; i < 1000; i++) {
    sum += i;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(test);
for (let i = 0; i < 20; i++) {
  test();
}
__native_OptimizeMaglevOnNextCall(test, "concurrent");
for (let i = 0; i < 50; i++) {
  test();
}
