(function() {
  let s = "my string";
  function indexOf() {
    return s.indexOf("string");
  }
  function includes() {
    return s.includes("string");
  }
  __native_PrepareFunctionForOptimization(indexOf);
  __native_PrepareFunctionForOptimization(includes);
  assertEquals(3, indexOf());
  assertTrue(includes());
  __native_OptimizeMaglevOnNextCall(indexOf);
  __native_OptimizeMaglevOnNextCall(includes);
  assertEquals(3, indexOf());
  assertTrue(includes());
})();

// Test with position.
(function() {
  let s = "my string";
  function indexOf() {
    return s.indexOf("string", 4);
  }
  function includes() {
    return s.includes("string", 4);
  }
  __native_PrepareFunctionForOptimization(indexOf);
  __native_PrepareFunctionForOptimization(includes);
  assertEquals(-1, indexOf());
  assertFalse(includes());
  __native_OptimizeMaglevOnNextCall(indexOf);
  __native_OptimizeMaglevOnNextCall(includes);
  assertEquals(-1, indexOf());
  assertFalse(includes());
})();

// Test with non-string search string (fallback to builtin).
(function() {
  let s = "my string 123";
  function indexOf() {
    return s.indexOf(123);
  }
  __native_PrepareFunctionForOptimization(indexOf);
  assertEquals(10, indexOf());
  __native_OptimizeMaglevOnNextCall(indexOf);
  assertEquals(10, indexOf());
})();
