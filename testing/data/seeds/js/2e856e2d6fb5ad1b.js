function min1(a) {
  return Math.min(a);
}
__native_PrepareFunctionForOptimization(min1);

min1(0.5, 1.5);

__native_OptimizeMaglevOnNextCall(min1);
assertEquals(6.1, min1(6.1));

// Passing a non-number will deopt.
assertEquals(1.5, min1({valueOf: () => 1.5}));

assertNotMaglevved(min1);

__native_OptimizeMaglevOnNextCall(min1);
assertEquals(6.1, min1(6.1));

// No we no longer speculate on the argument type being float64, so we also
// don't deopt.
assertEquals(1.5, min1({valueOf: () => 1.5}));
assertMaglevved(min1);
