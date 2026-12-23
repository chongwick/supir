(function() {
  function foo() {
    // no index results in index = 0
    return '\u1234'.charAt() == '\u1234';
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(true, foo());
  assertEquals(true, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(true, foo());
  assertOptimized(foo);
})();

// General case where index is within bounds
(function() {
  function foo() {
    return "\u2600\u2600\u2600 \u26A1 \u26A1 \u2603\u2603\u2603 \u2600".charAt(2) === "\u2600";
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(true, foo());
  assertEquals(true, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(true, foo());
  assertOptimized(foo);
})();

// Case wherein index is out of bounds (returns empty string)
(function() {
  function foo() {
    return "\u2600\u2600\u2600 \u26A1 \u26A1 \u2603\u2603\u2603 \u2600".charAt(100) === "";
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(true, foo());
  assertEquals(true, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(true, foo());
  assertOptimized(foo);
})();

// Case wherein index is negative (returns empty string)
(function() {
  function foo() {
    return "\u2600\u2600\u2600 \u26A1 \u26A1 \u2603\u2603\u2603 \u2600".charAt(-1) === "";
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(true, foo());
  assertEquals(true, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(true, foo());
})();
