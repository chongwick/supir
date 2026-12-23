function f(x) {
  while (true) {
    if (x) return 10;
  }
}

__native_PrepareFunctionForOptimization(f);
assertEquals(10, f(true));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(10, f(true));
