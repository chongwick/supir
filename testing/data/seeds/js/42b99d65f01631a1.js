function max2(a, b) {
  return Math.max(a, b);
}
__native_PrepareFunctionForOptimization(max2);

max2(0.5, 1.5);

__native_OptimizeFunctionOnNextCall(max2);

assertEquals(6.2, max2(6.1, 6.2));
assertEquals(6.2, max2(6.2, 6.1));

assertEquals(-6.1, max2(-6.1, -6.2));
assertEquals(-6.1, max2(-6.2, -6.1));

assertFalse(Object.is(-0, max2(-0.0, 0.0)));
assertFalse(Object.is(-0, max2(0.0, -0.0)));
assertFalse(Object.is(-0, max2(0.0, 0.0)));
assertTrue(Object.is(-0, max2(-0.0, -0.0)));

assertTrue(isNaN(max2(5.2, NaN)));
assertTrue(isNaN(max2(NaN, 5.3)));

assertSame(Infinity, max2(Infinity, Infinity));
assertSame(Infinity, max2(Infinity, -Infinity));
assertSame(Infinity, max2(-Infinity, Infinity));
assertSame(-Infinity, max2(-Infinity, -Infinity));

// No deopts.
assertOptimized(max2);
