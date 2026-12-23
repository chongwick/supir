function min2(a, b) {
  return Math.min(a, b);
}
__native_PrepareFunctionForOptimization(min2);

min2(0.5, 1.5);

__native_OptimizeFunctionOnNextCall(min2);

assertEquals(6.1, min2(6.1, 6.2));
assertEquals(6.1, min2(6.2, 6.1));

assertEquals(-6.2, min2(-6.1, -6.2));
assertEquals(-6.2, min2(-6.2, -6.1));

assertTrue(Object.is(-0, min2(-0.0, 0.0)));
assertTrue(Object.is(-0, min2(0.0, -0.0)));
assertFalse(Object.is(-0, min2(0.0, 0.0)));
assertTrue(Object.is(-0, min2(-0.0, -0.0)));

assertTrue(isNaN(min2(5.2, NaN)));
assertTrue(isNaN(min2(NaN, 5.3)));

assertSame(Infinity, min2(Infinity, Infinity));
assertSame(-Infinity, min2(Infinity, -Infinity));
assertSame(-Infinity, min2(-Infinity, Infinity));
assertSame(-Infinity, min2(-Infinity, -Infinity));

// No deopts.
assertOptimized(min2);
