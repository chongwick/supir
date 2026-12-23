function f(x) {
  return!!(x * 2) && true;
}

__native_PrepareFunctionForOptimization(f);
assertFalse(f(0));
assertTrue(f(1.5));

__native_OptimizeMaglevOnNextCall(f);
assertFalse(f(0));
assertTrue(f(1.5));
