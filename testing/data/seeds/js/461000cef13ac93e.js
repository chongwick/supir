function foo(size) {
  let a = new Uint8Array(size);
  let b = new Uint8ClampedArray(1);
  b[0] = a.length;
  return b;
}
__native_PrepareFunctionForOptimization(foo);

foo(100);

__native_OptimizeMaglevOnNextCall(foo);
const a = foo(100);
assertEquals(100, a[0]);
assertMaglevved(foo);

// Also large JSTypedArray lengths are supported.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const a2 = foo(largeLength);
  assertEquals(255, a2[0]);
  assertMaglevved(foo);
}
