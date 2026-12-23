function f(a, b) {
  try {
    return a + b;
  } catch(_) {
    return b;
  }
}

__native_PrepareFunctionForOptimization(f);
assertEquals(3n, f(1n, 2n));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(3n, f(1n, 2n));
assertOptimized(f);

// Triggering exception by mixing int and bigint, which will lazy deopt the
// function, since the catch block had never been used so far.
assertEquals(2n, f(1, 2n));
