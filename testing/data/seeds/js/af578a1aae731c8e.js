(function() {
  "use strict";
  var a = 23;
  function f() {
    for (let i = 0; i < 5; ++i) {
      a--;  // Make sure {a} is non-immutable, hence context allocated.
      function g() { return i }  // Make sure block has a context.
      if (i == 2) __native_OptimizeOsr();
    }
    return a;
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals(18, f());
})();
