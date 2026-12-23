function shift_left(val) {
  // JS spec says that the rhs of a shift should be taken modulo 32. As a
  // result, `1 << 32` is `1 << 0`, which is `1`.
  return 1 << (32 - val);
}

__native_PrepareFunctionForOptimization(shift_left);
assertEquals(1, shift_left(0));
assertEquals(1, shift_left(0));
__native_OptimizeFunctionOnNextCall(shift_left);
assertEquals(1, shift_left(0));
