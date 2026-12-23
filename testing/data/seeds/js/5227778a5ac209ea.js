(function() {
  let s = "my string";
  function foo() {
    return s[3];
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals("s", foo());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals("s", foo());
})();

// Sequential string (2 byte string).
(function() {
  let s = "my ⚡tring";
  function foo() {
    return s[3];
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals("⚡", foo());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals("⚡", foo());
})();

// Cons string.
(function() {
  let s = "my"
  s += " ";
  s += "string";
  function foo() {
    return s[3];
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals("s", foo());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals("s", foo());
})();

// Thin string.
(function() {
  let s = __native_ConstructThinString("my string is thin!");
  function foo() {
    return s[3];
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals("s", foo());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals("s", foo());
})();

// Sliced string.
(function() {
  let main_string = "The quick brown fox jumps over the lazy dog.";
  let s = main_string.slice(4, 19);
  function foo() {
    return s[0];
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals("q", foo());
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals("q", foo());
})();
