function foo(size) {
  let a = new Uint8Array(size);
  if (a.length) {
    return 1;
  }
}
__native_PrepareFunctionForOptimization(foo);

foo(100);
__native_OptimizeFunctionOnNextCall(foo);
const v1 = foo(100);
assertEquals(1, v1);
assertOptimized(foo);

// Also large JSTypedArray lengths are supported.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const v2 = foo(largeLength);
  assertEquals(1, v2);
  assertOptimized(foo);
}
