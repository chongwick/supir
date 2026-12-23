(function() {
  function add(x, y) {
    return x + y;
  }

  __native_PrepareFunctionForOptimization(add);
  assertEquals(3, add(1, 2));

  __native_OptimizeMaglevOnNextCall(add);
  assertEquals(3, add(1, 2));
  assertMaglevved(add);

  assertEquals(0x40000000, add(1, 0x3FFFFFFF));
  assertMaglevved(add);
})();

// Checks when we deopt due to tagging.
(function() {
  function add(x, y) {
    return x + y;
  }

  __native_PrepareFunctionForOptimization(add);
  assertEquals(3, add(1, 2));

  __native_OptimizeMaglevOnNextCall(add);
  assertEquals(3, add(1, 2));
  assertMaglevved(add);

  // We should deopt here in Int32Add.
  assertEquals(3.2, add(1.2, 2));
  assertNotMaglevved(add);
})();
