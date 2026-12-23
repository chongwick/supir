let b = [];
b[10] = 0;

function foo(size) {
  let a = new Uint8Array(size);
  b[a.length] = 1;
  return b;
}
__native_PrepareFunctionForOptimization(foo);

if (__native_Is64Bit()) {
  foo(100);
  const largeLength = 8589934592;
  foo(largeLength);

  __native_OptimizeFunctionOnNextCall(foo);
  const a1 = foo(100);
  assertEquals(1, a1[100]);
  assertOptimized(foo);

  const a2 = foo(largeLength);
  assertEquals(1, a2[largeLength]);
  assertOptimized(foo);
}
