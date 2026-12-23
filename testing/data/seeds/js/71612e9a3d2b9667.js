function __f_0( __v_18) {
  -1 % 11;
  return -1 % 11;
}
__native_PrepareFunctionForOptimization(__f_0);
assertEquals(-1, __f_0());
__native_OptimizeMaglevOnNextCall(__f_0);
assertEquals(-1, __f_0());
