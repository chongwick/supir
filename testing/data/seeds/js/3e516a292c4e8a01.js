function test_signed_lt(x) {
  x = x | 0;
  let y = (x + 1) | 0;
  y = (y - 1) | 0; // Simplified to x
  return x < y;    // Lowers to Turboshaft kSignedLessThan (Word32)
}

function test_signed_le(x) {
  x = x | 0;
  let y = (x + 1) | 0;
  y = (y - 1) | 0; // Simplified to x
  return x <= y;   // Lowers to Turboshaft kSignedLessThanOrEqual (Word32)
}

__native_PrepareFunctionForOptimization(test_signed_lt);
__native_PrepareFunctionForOptimization(test_signed_le);

assertFalse(test_signed_lt(42));
assertTrue(test_signed_le(42));

__native_OptimizeFunctionOnNextCall(test_signed_lt);
__native_OptimizeFunctionOnNextCall(test_signed_le);

assertFalse(test_signed_lt(42));
assertTrue(test_signed_le(42));

assertOptimized(test_signed_lt);
assertOptimized(test_signed_le);
