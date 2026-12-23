var x = 1;

function f(o) {
  return x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(1, f());

__native_OptimizeMaglevOnNextCall(f);
assertEquals(1, f());
assertMaglevved(f);

// Trigger a lazy deopt now, so that f() deopts on its next call.
x = 2;
assertNotMaglevved(f);
assertUnoptimized(f);
assertEquals(2, f());
