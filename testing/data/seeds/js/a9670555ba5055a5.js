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

  __native_OptimizeFunctionOnNextCall(foo);
  foo(100);
  assertEquals(100, scriptContextSlot);
  assertOptimized(foo);

  foo(largeLength);
  assertEquals(largeLength, scriptContextSlot);
  assertOptimized(foo);
}
