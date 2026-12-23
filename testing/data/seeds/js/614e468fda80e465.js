function max1(a) {
  return Math.max(a);
}
__native_PrepareFunctionForOptimization(max1);

max1(0.5, 1.5);

__native_OptimizeMaglevOnNextCall(max1);
assertEquals(6.1, max1(6.1));

// Passing a non-number will deopt.
assertEquals(1.5, max1({valueOf: () => 1.5}));

assertNotMaglevved(max1);

__native_OptimizeMaglevOnNextCall(max1);
assertEquals(6.1, max1(6.1));

// No we no longer speculate on the argument type being float64, so we also
// don't deopt.
assertEquals(1.5, max1({valueOf: () => 1.5}));
assertMaglevved(max1);
