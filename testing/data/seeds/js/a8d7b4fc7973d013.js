(function TestCSAStringFromCharCode() {
  assertEquals("\uffff", String.fromCharCode(-1));
  assertEquals("\u00ff", String.fromCharCode(255));
  assertTrue(isOneByteString(String.fromCharCode(255)));
})();

// Test Maglev IR BuiltinStringFromCharCode constant folding boundary
// condition (<= 255).
(function TestMaglevStringFromCharCodeBoundary() {
  function foo() {
    return String.fromCharCode(255);
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals("\u00ff", foo());
  assertTrue(isOneByteString(foo()));
  assertEquals("\u00ff", foo());
  assertTrue(isOneByteString(foo()));
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals("\u00ff", foo());
  assertTrue(isOneByteString(foo()));
})();
