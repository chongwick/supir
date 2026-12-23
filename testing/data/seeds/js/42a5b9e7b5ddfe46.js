function f(x) {
  if (x) return 1;
  return 2;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(1, f(true));
assertEquals(2, f(false));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(1, f(true));
assertEquals(2, f(false));
