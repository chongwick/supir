function foo(size) {
  let a = new Uint8Array(size);
  return a.length | 0xff;
}
__native_PrepareFunctionForOptimization(foo);

foo(100);

__native_OptimizeMaglevOnNextCall(foo);
const a = foo(100);
assertEquals(100 | 0xff, a);
assertMaglevved(foo);

// Also large JSTypedArray lengths are supported.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const a2 = foo(largeLength);
  assertEquals(largeLength | 0xff, a2);
  assertMaglevved(foo);
}
