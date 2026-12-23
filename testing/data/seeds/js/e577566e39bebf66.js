(function() {
  function foo(x) {
    return (x * -2) % (2 ** 32) === 0;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(2));
  assertFalse(foo(1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(2));
  assertFalse(foo(1));

  // Now `foo` should stay optimized even if `x * -2` would
  // produce -0, aka when we pass a zero value for `x`.
  assertTrue(foo(0));
  assertOptimized(foo);
})();
