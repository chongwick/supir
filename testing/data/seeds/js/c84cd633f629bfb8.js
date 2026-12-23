(function() {
  function foo(x) {
    // Arrange x such that TurboFan infers type PlainNumber \/ NaN.
    x = +x;
    x = Math.abs(x) - 1.0;
    return Object.is(-0, Math.trunc(x));
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(1.5));
  assertTrue(foo(0.5));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(1.5));
  assertTrue(foo(0.5));
})();

// Ensure that the typing rule for Math.trunc deals correctly with
// NaN inputs, which are mapped to NaN.
(function() {
  function foo(x) {
    // Arrange x such that TurboFan infers type PlainNumber \/ NaN.
    x = +x;
    x = Math.abs(x) - 1.0;
    return Object.is(NaN, Math.trunc(x));
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(1.5));
  assertTrue(foo(NaN));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(1.5));
  assertTrue(foo(NaN));
})();
