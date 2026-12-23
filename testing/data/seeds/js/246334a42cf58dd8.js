function foo(a, b) {
  // This must be "x = Int32AddWithOverflow(Int32AddWithOverflow(a, b), b)".
  // Cannot use "x = Int32Add(Int32AddWithOverflow(a, b), b)" here, since not all
  // uses of x are truncating.
  let x = a + b + b;
  return x - (x|0);
}
__native_PrepareFunctionForOptimization(foo);

foo(0, 1);

__native_OptimizeMaglevOnNextCall(foo);

foo(0, 1);

assertEquals(4294967296, foo(1073741823, 1073741823));

// Deopt because the addition overflows.
assertNotMaglevved(foo);
