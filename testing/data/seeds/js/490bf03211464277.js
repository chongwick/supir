function test_undetectable(obj) {
  return obj == null;
}

// Warm up with regular objects.
__native_PrepareFunctionForOptimization(test_undetectable);
assertEquals(false, test_undetectable({}));
assertEquals(false, test_undetectable([]));

// Optimize with Maglev.
__native_OptimizeMaglevOnNextCall(test_undetectable);
assertEquals(false, test_undetectable({}));

// Instantiating an undetectable object invalidates the NoUndetectableObjects
// protector cell.
const undetectable = __native_GetUndetectable();
assertEquals(true, undetectable == null);

// Re-optimize after protector invalidation; now Maglev should not constant-fold
// to false, and should correctly identify the undetectable object.
__native_PrepareFunctionForOptimization(test_undetectable);
__native_OptimizeMaglevOnNextCall(test_undetectable);
assertEquals(true, test_undetectable(undetectable));
