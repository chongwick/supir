function lengthMinusOne(array) {
  return array.length - 1;
}

if (__native_Is64Bit()) {
  const small = new Uint8Array(8);
  const maxInt32 = new Uint8Array(2147483647);  // 2^31 - 1
  const large = new Uint8Array(2147483648);  // 2^31

  __native_PrepareFunctionForOptimization(lengthMinusOne);
  assertEquals(7, lengthMinusOne(small));
  __native_OptimizeMaglevOnNextCall(lengthMinusOne);
  assertEquals(7, lengthMinusOne(small));
  assertMaglevved(lengthMinusOne);

  // The largest length that still converts to an Int32.
  assertEquals(2147483646, lengthMinusOne(maxInt32));
  assertMaglevved(lengthMinusOne);

  // One more does not, so the conversion deoptimizes.
  assertEquals(2147483647, lengthMinusOne(large));
  assertUnoptimized(lengthMinusOne);
}
