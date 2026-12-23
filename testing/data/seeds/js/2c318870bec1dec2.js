function foo() {
  try {

  } finally {
    return 1;
  }
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(), 1);
assertEquals(foo(), 1);
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(foo(), 1)
// Maglev will not compile this function now because it has handler table.
// After exceptions are supported in Maglev, we could enable the assert below.
// assertMaglevved(foo);
