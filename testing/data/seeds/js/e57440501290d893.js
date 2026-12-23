function foo(size) {
  let a = new Uint8Array(size);
  return !!a.length && true;
}
__native_PrepareFunctionForOptimization(foo);

foo(100);

__native_OptimizeMaglevOnNextCall(foo);
const v1 = foo(100);
assertTrue(v1);
assertMaglevved(foo);

// Also large JSTypedArray lengths are supported.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const v2 = foo(largeLength);
  assertTrue(v2);
  assertMaglevved(foo);
}
