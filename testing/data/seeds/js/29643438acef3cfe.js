function foo(size) {
  let a = new Uint8Array(size);
  let b = new Uint8Array(size + 1);
  b[a.length] = 1;
  return b;
}
__native_PrepareFunctionForOptimization(foo);

if (__native_Is64Bit()) {
  try {
    foo(100);
    const largeLength = 8589934592;
    foo(largeLength);

    __native_OptimizeMaglevOnNextCall(foo);
    const a1 = foo(100);
    assertEquals(1, a1[100]);
    assertMaglevved(foo);

    const a2 = foo(largeLength);
    assertEquals(1, a2[largeLength]);

    // TODO(389019544): Fix the deopt loop and enable this:
    // assertMaglevved(foo);
    // Once this is fixed also --no-optimize-maglev-optimizes-to-turbofan
    // could be removed.
    assertNotMaglevved(foo);  // This will fail when the issue is fixed.
  } catch (e) {
    // If alloating the TypedArray failed, we'll get a RangeError. Other
    // errors are just normal test failures.
    assertTrue(e instanceof RangeError);
  }
}
