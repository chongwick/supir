function foo(size) {
  let a = new Uint8Array(size);
  return a.length;
}
__native_PrepareFunctionForOptimization(foo);

if (__native_Is64Bit()) {
  foo(100);
  const largeLength = 8589934592;
  foo(largeLength);

  __native_OptimizeFunctionOnNextCall(foo);
  const val1 = foo(100);
  assertEquals(100, val1);
  assertOptimized(foo);

  const val2 = foo(largeLength);
  assertEquals(largeLength, val2);
  assertOptimized(foo);
}
