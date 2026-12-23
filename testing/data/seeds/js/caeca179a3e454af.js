function foo(size, b) {
  let a = new Uint8Array(size);
  let c = 0;
  if (b) {
    c = a.length;
  }
  return c;
}
__native_PrepareFunctionForOptimization(foo);

foo(100, true);
foo(100, false);

__native_OptimizeFunctionOnNextCall(foo);
const v1 = foo(100, true);
assertEquals(100, v1);
assertOptimized(foo);

// Also large JSTypedArray lengths are supported.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const v2 = foo(largeLength, true);
  assertEquals(largeLength, v2);
  assertOptimized(foo);
}
