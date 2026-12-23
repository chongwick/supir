function foo(size) {
  let a = new Uint8Array(size);
  return !a.length;
}
__native_PrepareFunctionForOptimization(foo);

foo(100);

__native_OptimizeFunctionOnNextCall(foo);
const v1 = foo(100);
assertFalse(v1);
assertOptimized(foo);

// Also large JSTypedArray lengths are supported.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const v2 = foo(largeLength);
  assertFalse(v2);
  assertOptimized(foo);
}
