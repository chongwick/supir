function cmp_str(a, b) {
  return a < b;
}

__native_PrepareFunctionForOptimization(cmp_str);
assertEquals(true, cmp_str("abc", "def"));
__native_OptimizeFunctionOnNextCall(cmp_str);
assertEquals(true, cmp_str("abc", "def"));
assertOptimized(cmp_str);
