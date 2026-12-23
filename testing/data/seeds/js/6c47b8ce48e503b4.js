function foo(size) {
  let a = new Uint8Array(size);
  return Number.parseInt(a.length);
}
__native_PrepareFunctionForOptimization(foo);

foo(100);

__native_OptimizeMaglevOnNextCall(foo);
const v1 = foo(100);
assertEquals(100, v1);
assertMaglevved(foo);

// Also large JSTypedArray lengths are supported.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const v2 = foo(largeLength);
  assertEquals(largeLength, v2);
  assertMaglevved(foo);
}
