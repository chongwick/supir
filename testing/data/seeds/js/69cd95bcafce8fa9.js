function foo(o) {
  for (var i in o) {
    return o[i];
  }
}

var o = { x: 0.5 };

// Warm up foo with Double values in the enum cache.
__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(o), 0.5);
assertEquals(foo(o), 0.5);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(foo(o), 0.5);

// Transition the double field to a tagged field
o.x = "abc";

// Make sure that the optimized code correctly loads the tagged field.
assertEquals(foo(o), "abc");
