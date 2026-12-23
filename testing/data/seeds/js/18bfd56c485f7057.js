function mod(a, b) {
  return a % b;
}

// Feed integer type info and optimize.
;
__native_PrepareFunctionForOptimization(mod);
assertEquals(0, mod(4, 2));
assertEquals(1, mod(3, 2));
__native_OptimizeFunctionOnNextCall(mod);

// Surprise mod with overflow.
assertEquals(-Infinity, 1 / mod(-2147483648, -1));
