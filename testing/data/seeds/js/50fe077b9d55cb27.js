(function() {
  function foo(x) {
    return String.fromCodePoint(x);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals("\u0000", foo(0));
  assertEquals("\u0000", foo(-0));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals("\u0000", foo(0));
  assertEquals("\u0000", foo(-0));
  assertOptimized(foo);

  // Prepare foo to be re-optimized, ensuring it's bytecode / feedback vector
  // doesn't get flushed after deoptimization.
  __native_PrepareFunctionForOptimization(foo);

  // Now passing anything outside the valid code point
  // range should invalidate the optimized code.
  assertThrows(_ => foo(-1));
  assertUnoptimized(foo);

  // And TurboFan should not inline the builtin anymore
  // from now on (aka no deoptimization loop).
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals("\u0000", foo(0));
  assertEquals("\u0000", foo(-0));
  assertThrows(_ => foo(-1));
  assertOptimized(foo);
})();
