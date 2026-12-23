function foo(a) {
  var y = 0x7fffffff;  // 2^31 - 1

  // Widen the static type of y (this condition never holds).
  if (a == NaN) y = NaN;

  // The next condition holds only in the warmup run. It leads to Smi
  // (SignedSmall) feedback being collected for the addition below.
  if (a) y = -1;

  const z = (y + 1)|0;
  return z < 0;
}

__native_PrepareFunctionForOptimization(foo);
assertFalse(foo(true));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(false));
