(function() {
  function f() {
    return [];
  }

  __native_PrepareFunctionForOptimization(f);
  f();

  __native_OptimizeMaglevOnNextCall(f);
  assertEquals(0, f().length);
  assertMaglevved(f);
})();

// Calls builtin create shallow object.
(function() {
  function f() {
    return {a: 42, b: 24};
  }

  __native_PrepareFunctionForOptimization(f);
  f();
  f();

  __native_OptimizeMaglevOnNextCall(f);
  assertEquals(42, f().a);
  assertMaglevved(f);
})();

// Calls runtime create literal object.
(function() {
  function f() {
    return { out: { in: 42 } }
  }

  __native_PrepareFunctionForOptimization(f);
  f();
  f();

  __native_OptimizeMaglevOnNextCall(f);
  assertEquals(42, f().out.in);
  assertMaglevved(f);
})();
