function test() {
  assertEquals(6.1, Math.min(6.1, 6.2));
  assertEquals(6.1, Math.min(6.2, 6.1));

  assertEquals(-6.2, Math.min(-6.1, -6.2));
  assertEquals(-6.2, Math.min(-6.2, -6.1));

  assertTrue(Object.is(-0, Math.min(-0.0, 0.0)));
  assertTrue(Object.is(-0, Math.min(0.0, -0.0)));
  assertFalse(Object.is(-0, Math.min(0.0, 0.0)));
  assertTrue(Object.is(-0, Math.min(-0.0, -0.0)));

  assertTrue(isNaN(Math.min(5.2, NaN)));
  assertTrue(isNaN(Math.min(NaN, 5.3)));

  assertSame(Infinity, Math.min(Infinity, Infinity));
  assertSame(-Infinity, Math.min(Infinity, -Infinity));
  assertSame(-Infinity, Math.min(-Infinity, Infinity));
  assertSame(-Infinity, Math.min(-Infinity, -Infinity));
}

__native_PrepareFunctionForOptimization(test);
test();
__native_OptimizeFunctionOnNextCall(test);
test();

// No deopts.
assertOptimized(test);
