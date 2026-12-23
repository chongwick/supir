function isBoolean(v) {
  return typeof v === "boolean";
}

__native_PrepareFunctionForOptimization(isBoolean);
assertTrue(isBoolean(true));
assertTrue(isBoolean(false));
assertFalse(isBoolean({}));

__native_OptimizeFunctionOnNextCall(isBoolean);
assertTrue(isBoolean(true));
assertTrue(isBoolean(false));
assertFalse(isBoolean({}));
