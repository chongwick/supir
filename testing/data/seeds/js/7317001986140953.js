function foo(size) {
  let a = new Uint8Array(size);
  let b = a.length;
  __native_DeoptimizeNow();
  return b;
}
__native_PrepareFunctionForOptimization(foo);

if (__native_Is64Bit()) {
  const largeLength = 8589934592;
  assertEquals(largeLength, foo(largeLength));

  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(largeLength, foo(largeLength));
}
