async function f(v) {
  return await Promise.resolve(v);
}
__native_PrepareFunctionForOptimization(f);
assertPromiseResult(f(1), r1 => {
  assertEquals(1, r1);
  __native_OptimizeFunctionOnNextCall(f);
  assertPromiseResult(f(2), r2 => {
    assertEquals(2, r2);
    assertOptimized(f);

    Object.defineProperty(Object.prototype, 'then', {
      get() { return undefined; },
      configurable: true,
    });
    assertUnoptimized(f);

    assertPromiseResult(f(3), r3 => {
      assertEquals(3, r3);
      __native_PrepareFunctionForOptimization(f);
      assertPromiseResult(f(4), r4 => {
        assertEquals(4, r4);
        __native_OptimizeFunctionOnNextCall(f);
        assertPromiseResult(f(5), r5 => {
          assertEquals(5, r5);
          assertOptimized(f);
          assertPromiseResult(f(7), r6 => assertEquals(7, r6));
        });
      });
    });
  });
});
