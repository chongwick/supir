(function() {
  function foo(s) {
    return "abcdefghijklm" + s;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(isOneByteString(foo("0")));
  assertTrue(isOneByteString(foo("0")));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(isOneByteString(foo("0")));
})();

(function() {
  function foo(s) {
    return s + "abcdefghijklm";
  }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(isOneByteString(foo("0")));
  assertTrue(isOneByteString(foo("0")));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(isOneByteString(foo("0")));
})();

(function() {
  function foo(s) {
    return "abcdefghijklm" + s;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(isOneByteString(foo("\u1234")));
  assertFalse(isOneByteString(foo("\u1234")));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(isOneByteString(foo("\u1234")));
})();

(function() {
  function foo(s) {
    return s + "abcdefghijklm";
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(isOneByteString(foo("\u1234")));
  assertFalse(isOneByteString(foo("\u1234")));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(isOneByteString(foo("\u1234")));
})();

(function() {
  function foo(s) {
    return "abcdefghijkl\u1234" + s;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(isOneByteString(foo("0")));
  assertFalse(isOneByteString(foo("0")));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(isOneByteString(foo("0")));
})();

(function() {
  function foo(s) {
    return s + "abcdefghijkl\u1234";
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(isOneByteString(foo("0")));
  assertFalse(isOneByteString(foo("0")));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(isOneByteString(foo("0")));
})();
