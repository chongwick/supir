function f(string, radix) {
  // Use a phi to force radix into heap number representation.
  radix = radix == 0 ? radix : radix >> 0;
  if (radix != 2) return NaN;
  return __native_StringParseInt(string, radix);
};
__native_PrepareFunctionForOptimization(f);
assertEquals(2, -4294967294 >> 0);
assertEquals(3, f("11", -4294967294));
assertEquals(NaN, f("11", -2147483650));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(3, f("11", -4294967294));
