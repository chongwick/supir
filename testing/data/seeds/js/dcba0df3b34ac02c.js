var x = 1;
var do_change = {};
do_change = false;

function g() {
  if (do_change) {
    x = 2;
    return 40;
  }
  return 30;
}

function f() {
  return g() + x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(31, f());

__native_OptimizeMaglevOnNextCall(f);
assertEquals(31, f());
assertMaglevved(f);

// Trigger a lazy deopt on the next g() call.
do_change = true;
assertEquals(42, f());
assertNotMaglevved(f);
assertUnoptimized(f);
