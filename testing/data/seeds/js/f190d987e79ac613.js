const value = 2.2;

function test(x) {
  return x;
}

function g(x) {
  assertEquals(value + 1, x);
}

function f(b, a) {
  var x = a + 1;
  if (test(b)) { // This forces x to be spilled.
    g(x); // When we lazy deopt, we call g with the materialized
          // value from the stack.
  }
  return x + 1;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(4.2, f(false, value));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(4.2, f(false, value));
assertMaglevved(f);

// We should deopt here.
assertEquals(4.2, f(true, value));
assertNotMaglevved(f);
