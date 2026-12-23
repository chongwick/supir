function f(y) {
  const x = y % y;
  return 1 / x;
}
__native_PrepareFunctionForOptimization(f);
assertEquals(f(2), Infinity);
__native_OptimizeMaglevOnNextCall(f);
assertEquals(f(-2), -Infinity);
