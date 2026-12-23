var b = 1;
function foo() {
  return typeof(b)
}

__native_PrepareFunctionForOptimization(foo);
assertEquals("number", foo());
assertEquals("number", foo());
__native_OptimizeMaglevOnNextCall(foo);
assertEquals("number", foo());
assertEquals("number", foo());
assertMaglevved(foo);

// We should deopt here.
b = 2
assertNotMaglevved(foo)
assertEquals("number", foo());
