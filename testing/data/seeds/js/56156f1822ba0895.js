function min2(a, b) {
  return Math.min(a, b);
}
__native_PrepareFunctionForOptimization(min2);

min2(0.5, 1.5);

__native_OptimizeFunctionOnNextCall(min2);
assertEquals(6.1, min2(6.1, 6.2));

// Passing a non-number will deopt.
assertEquals(0.5, min2(0.5, {valueOf: () => 1.5}));

assertUnoptimized(min2);

__native_OptimizeFunctionOnNextCall(min2);
assertEquals(6.1, min2(6.1, 6.2));

// No we no longer speculate on the argument type being float64, so we also
// don't deopt.
assertEquals(0.5, min2(0.5, {valueOf: () => 1.5}));
assertOptimized(min2);
