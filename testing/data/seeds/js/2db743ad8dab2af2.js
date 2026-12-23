(function f() {
  function assignSloppy() {
    f = 0;
  }
  assertDoesNotThrow(assignSloppy);

  function assignStrict() {
    'use strict';
    f = 0;
  }
  assertThrows(assignStrict, TypeError);

  function assignStrictLookup() {
    eval("'use strict'; f = 1;");
  }
  assertThrows(assignStrictLookup, TypeError);
})();

// Tests for compound assignments which are handled differently
// in crankshaft.
(function f() {
  function assignSloppy() {
    f += "x";
  };
  __native_PrepareFunctionForOptimization(assignSloppy);
  assertDoesNotThrow(assignSloppy);
  assertDoesNotThrow(assignSloppy);
  __native_OptimizeFunctionOnNextCall(assignSloppy);
  assertDoesNotThrow(assignSloppy);

  function assignStrict() {
    'use strict';
    f += "x";
  };
  __native_PrepareFunctionForOptimization(assignStrict);
  assertThrows(assignStrict, TypeError);
  assertThrows(assignStrict, TypeError);
  __native_OptimizeFunctionOnNextCall(assignStrict);
  assertThrows(assignStrict, TypeError);
})();
