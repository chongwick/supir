function foo(a, b) {
  // We can have "x = Int32Add(Int32AddWithOverflow(a, b), b)", since
  // all uses of x are truncating.
  let x = a + b + b;
  return (x|0);
}
__native_PrepareFunctionForOptimization(foo);

foo(0, 1);

__native_OptimizeMaglevOnNextCall(foo);

assertEquals(10, foo(6, 2));

assertEquals(-1073741827, foo(1073741823, 1073741823));

// No deopts even if the addition overflows.
assertMaglevved(foo);
