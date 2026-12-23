function max2(a, b) {
  return Math.max(a, b);
}
__native_PrepareFunctionForOptimization(max2);

max2(0.5, 1.5);

__native_OptimizeMaglevOnNextCall(max2);
assertEquals(6.2, max2(6.1, 6.2));

// Passing a non-number will deopt.
assertEquals(1.5, max2(0.5, {valueOf: () => 1.5}));

assertNotMaglevved(max2);

__native_OptimizeMaglevOnNextCall(max2);
assertEquals(6.2, max2(6.1, 6.2));

// No we no longer speculate on the argument type being float64, so we also
// don't deopt.
assertEquals(1.5, max2(0.5, {valueOf: () => 1.5}));
assertMaglevved(max2);
