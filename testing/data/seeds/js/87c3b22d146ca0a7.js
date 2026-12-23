function Uint32LessThan(a, b) {
  return (a >>> 0) < (b >>> 0);
}

__native_PrepareFunctionForOptimization(Uint32LessThan);
assertTrue(Uint32LessThan(0x7fffffff, 0x80000000));
assertFalse(Uint32LessThan(0x80000000, 0x7fffffff));
__native_OptimizeFunctionOnNextCall(Uint32LessThan);
assertTrue(Uint32LessThan(0x7fffffff, 0x80000000));
assertFalse(Uint32LessThan(0x80000000, 0x7fffffff));
assertFalse(Uint32LessThan(0xffffffff, 0));
assertTrue(Uint32LessThan(0, 0xffffffff));
assertFalse(Uint32LessThan(0xffffffff, 0xffffffff));
assertOptimized(Uint32LessThan);
