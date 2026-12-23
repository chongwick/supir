function ensureNotNegative(x) {
  return Math.max(0, x | 0);
};
__native_PrepareFunctionForOptimization(ensureNotNegative);

ensureNotNegative(1);
ensureNotNegative(2);

__native_OptimizeFunctionOnNextCall(ensureNotNegative);

var r = ensureNotNegative(-1);

assertEquals(0, r);
