(function testOneElementArrayVariableIndex() {
  function f(i) {
    const a = new Array("first");
    return a[i];
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("first", f(0));
  assertEquals("first", f(0));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("first", f(0));
})();

// Test variable index access to array with 2 elements.
(function testTwoElementArrayVariableIndex() {
  function f(i) {
    const a = new Array("first", "second");
    return a[i];
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("first", f(0));
  assertEquals("second", f(1));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("first", f(0));
  assertEquals("second", f(1));
})();
