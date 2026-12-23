function f0() {
  try {
    return Math.pow(129n);
  } catch(e3) {
    return 42;
  }
}
__native_PrepareFunctionForOptimization(f0);
assertEquals(f0(), 42);
assertEquals(f0(), 42);
__native_OptimizeMaglevOnNextCall(f0);
assertEquals(f0(), 42);
