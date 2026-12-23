function pure_idx(a, b) {
  a = a | 0;
  b = b & 0xffff;
  return ( (a % b) + 11 ) | 0;
}

__native_PrepareFunctionForOptimization(pure_idx);
pure_idx(0, 42);
pure_idx(123456789123, 42);

__native_OptimizeFunctionOnNextCall(pure_idx);
assertEquals(0, pure_idx(0xdeadbeef, 0));
