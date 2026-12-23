function foo(size) {
  let a = new Uint8Array(size);
  return (+a.length > 0);
}
__native_PrepareFunctionForOptimization(foo);

foo(100);
__native_OptimizeMaglevOnNextCall(foo);
const v1 = foo(100);
assertTrue(v1);
assertMaglevved(foo);

// But large JSTypedArray lengths cause a deopt, because the length doesn't
// match the feedback (SignedSmall).
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const v2 = foo(largeLength);
  assertTrue(v2);
  assertNotMaglevved(foo);
}
