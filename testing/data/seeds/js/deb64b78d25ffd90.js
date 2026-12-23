function f(x) {
  if (x < 0) return -1;
  return 1;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(-1, f(-2));
assertEquals(1, f(0));
assertEquals(1, f(2));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(-1, f(-2));
assertEquals(1, f(0));
assertEquals(1, f(2));
