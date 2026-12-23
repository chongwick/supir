var global = 0;

function foo(size) {
  let a = new Uint8Array(size);
  global = a.length;
}
__native_PrepareFunctionForOptimization(foo);

foo(100);

__native_OptimizeFunctionOnNextCall(foo);
foo(100);
assertEquals(100, global);
assertOptimized(foo);

// If we create a large JSTypedArray (length doesn't fit in Smi), we'll deopt
// because the large length doesn't match the existing type for global.
if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  foo(largeLength);
  assertEquals(largeLength, global);
  assertUnoptimized(foo);
}
