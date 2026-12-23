(function() {
  function foo(x) {
    // Arrange x such that TurboFan infers type [-inf, inf] \/ MinusZero.
    x = +x;
    x = Math.round(x);
    return Object.is(-0, Math.min(-1, x))
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(-0));
  assertFalse(foo(-1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(-0));
  assertFalse(foo(-1));
})();

// Test the case where +0 is ruled out because it's strictly greater than -0.
(function() {
  function foo(x) {
    // Arrange x such that TurboFan infers type [-inf, inf] \/ MinusZero.
    x = +x;
    x = Math.round(x);
    return Object.is(+0, Math.min(-0, x))
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(-0));
  assertFalse(foo(-1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(-0));
  assertFalse(foo(-1));
})();
