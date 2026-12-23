let scriptContextSlot = 0;

function foo(size) {
  let a = new Uint8Array(size);
  scriptContextSlot = a.length;
}
__native_PrepareFunctionForOptimization(foo);

if (__native_Is64Bit()) {
  foo(100);
  const largeLength = 8589934592;
  foo(largeLength);

  __native_OptimizeMaglevOnNextCall(foo);
  foo(100);
  assertEquals(100, scriptContextSlot);
  assertMaglevved(foo);

  foo(largeLength);
  assertEquals(largeLength, scriptContextSlot);
  assertMaglevved(foo);
}
