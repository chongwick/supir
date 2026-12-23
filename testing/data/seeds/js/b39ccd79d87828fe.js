var a = [0, 1];
a["true"] = "true";
a["false"] = "false";
a["null"] = "null";
a["undefined"] = "undefined";

// Ensure we don't accidentially truncate true when used to index arrays.
(function() {
  function f(x) { return a[x]; }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(0, f(0));
  assertEquals(0, f(0));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("true", f(true));
})();

// Ensure we don't accidentially truncate false when used to index arrays.
(function() {
  function f( x) { return a[x]; }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(0, f(0));
  assertEquals(0, f(0));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("false", f(false));
})();

// Ensure we don't accidentially truncate null when used to index arrays.
(function() {
  function f( x) { return a[x]; }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(0, f(0));
  assertEquals(0, f(0));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("null", f(null));
})();

// Ensure we don't accidentially truncate undefined when used to index arrays.
(function() {
  function f( x) { return a[x]; }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(0, f(0));
  assertEquals(0, f(0));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("undefined", f(undefined));
})();
