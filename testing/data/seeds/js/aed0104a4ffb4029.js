let b = [];
b[10] = 0;
function foo(size) {
  let a = new Uint8Array(size);
  b[a.length] = 1;
  return b;
}
__native_PrepareFunctionForOptimization(foo);

foo(100);

__native_OptimizeFunctionOnNextCall(foo);
const a1 = foo(100);
assertEquals(1, a1[100]);
assertOptimized(foo);

// If we create a large JSTypedArray (length doesn't fit in Int32), we'll deopt
// because the large length doesn't match the existing feedback for b[a.length].
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  const a2 = foo(largeLength);
  assertEquals(1, a2[largeLength]);
  assertUnoptimized(foo);
}
