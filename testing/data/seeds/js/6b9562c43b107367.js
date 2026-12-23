(() => {
  function f(a) {
    return "abc".concat();
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("abc", f());
  assertEquals("abc", f());
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("abc", f());
})();

(() => {
  function f(a) {
    return "abc".concat(a);
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("abcde", f("de"));
  assertEquals("abcde", f("de"));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("abcde", f("de"));
})();

(() => {
  function f(a) {
    return "abc".concat(a);
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("abcde", f("de"));
  assertEquals("abcde", f("de"));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("abc1", f(1));
})();

(() => {
  function f(a) {
    return "abc".concat(a);
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("abcde", f("de"));
  assertEquals("abcde", f("de"));
  __native_OptimizeFunctionOnNextCall(f);
  var s = "x".repeat(__native_StringMaxLength());
  assertThrows(() => f(s), RangeError);
})();


(() => {
  function f(a) {
    return "ab".concat("c");
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("abc", f());
  assertEquals("abc", f());
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("abc", f());
})();

(() => {
  function f(a) {
    return "ab".concat("c", a);
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("abcde", f("de"));
  assertEquals("abcde", f("de"));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("abcde", f("de"));
})();

(() => {
  function f(a) {
    return "ab".concat("c", a);
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("abcde", f("de"));
  assertEquals("abcde", f("de"));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("abc1", f(1));
})();

(() => {
  function f(a) {
    return "ab".concat("c", a);
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("abcde", f("de"));
  assertEquals("abcde", f("de"));
  __native_OptimizeFunctionOnNextCall(f);
  var s = "x".repeat(__native_StringMaxLength());
  assertThrows(() => f(s), RangeError);
})();
