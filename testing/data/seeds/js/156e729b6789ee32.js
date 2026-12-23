function f(a, c, b) {
  let bitwise = a | c;
  let phi = b ? bitwise : 42;

  // Smi feedback for ToNumber makes phi untagging insert CheckInt32IsSmi for
  // the Int32 phi. The check must ignore the high 32 bits and only validate the
  // Int32 payload.
  let number = +phi;
  if (phi < 100) return number;
  return 0;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(42, f(0, -1, false));
assertEquals(-1, f(0, -1, true));
assertEquals(42, f(0, -1, false));
assertEquals(-1, f(0, -1, true));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(42, f(0, -1, false));
assertMaglevved(f);

assertEquals(-1, f(0, -1, true));
assertMaglevved(f);
