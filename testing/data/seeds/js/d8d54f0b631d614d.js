function foo(size) {
  let a = new Uint8Array(size);
  return a.length;
}
__native_PrepareFunctionForOptimization(foo);

foo(100);

__native_OptimizeFunctionOnNextCall(foo);
const val = foo(100);
assertEquals(100, val);
assertOptimized(foo);

// Also large JSTypedArray lengths are supported.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const a2 = foo(largeLength);
  assertEquals(largeLength, a2);
  assertOptimized(foo);
}
