var b = 1;
function foo(x) {
  return b + x
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(2, foo(1));
assertEquals(3, foo(2));
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(4, foo(3));
assertEquals(5, foo(4));
assertMaglevved(foo);

// We should deopt here.
b = 2
assertNotMaglevved(foo)
assertEquals(7, foo(5));
