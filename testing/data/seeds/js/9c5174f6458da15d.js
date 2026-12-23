function foo(size) {
  let a = new Uint8Array(size);
  return (+a.length > 0);
}
__native_PrepareFunctionForOptimization(foo);

if (__native_Is64Bit()) {
  foo(100);
  const largeLength = 8589934592;
  foo(largeLength);

  __native_OptimizeFunctionOnNextCall(foo);
  const v1 = foo(100);
  assertTrue(v1);
  assertOptimized(foo);

  const v2 = foo(largeLength);
  assertTrue(v2);
  assertOptimized(foo);
}
