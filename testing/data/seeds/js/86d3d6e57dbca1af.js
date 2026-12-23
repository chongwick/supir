function ret_bool(a) {
  let v = a * 1.35;
  return !v;
}

__native_PrepareFunctionForOptimization(ret_bool);
assertEquals(false, ret_bool(1.5));
assertEquals(true, ret_bool(0));
assertEquals(true, ret_bool(NaN));
__native_OptimizeFunctionOnNextCall(ret_bool);
assertEquals(false, ret_bool(1.5));
assertEquals(true, ret_bool(0));
assertEquals(true, ret_bool(NaN));
assertOptimized(ret_bool);
