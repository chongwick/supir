(function InlinedThrowAtEndOfTry() {
  function g() {
    __native_DeoptimizeFunction(f);
    throw "boom";
  }
  function f() {
    try {
      g();  // Right at the end of try.
    } catch (e) {
      assertEquals('boom', e);
    }
  };
  __native_PrepareFunctionForOptimization(f);
  assertDoesNotThrow(f);
  assertDoesNotThrow(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertDoesNotThrow(f);
})();

(function InlinedThrowInFrontOfTry() {
  function g() {
    __native_DeoptimizeFunction(f);
    throw "boom";
  }
  function f() {
    g();  // Right in front of try.
    try {
      Math.random();
    } catch (e) {
      assertUnreachable();
    }
  };
  __native_PrepareFunctionForOptimization(f);
  assertThrows(f);
  assertThrows(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertThrows(f);
})();
