function foo(x) {
  return x >> 32; // We should not shift anything here!
}
__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo(42));
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(42, foo(42));
