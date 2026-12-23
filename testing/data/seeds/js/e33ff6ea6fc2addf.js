(function() {
  function bar(x) {
    return 1e-308 * x;
  }
  bar(1);

  function foo() {
    return Object.is(-0, bar(-1e-308));
  }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo());
  assertTrue(foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo());
})();

// Test that multiplication of integer by 0 produces the correct results.
(function() {
  function foo(x) {
    return 0 * Math.round(x);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo(0.1));
  assertEquals(-0, foo(-0.1));
  assertEquals(NaN, foo(NaN));
  assertEquals(NaN, foo(Infinity));
  assertEquals(NaN, foo(-Infinity));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(0.1));
  assertEquals(-0, foo(-0.1));
  assertEquals(NaN, foo(NaN));
  assertEquals(NaN, foo(Infinity));
  assertEquals(NaN, foo(-Infinity));
})();

// Test that multiplication properly preserves -0 and NaN, and doesn't
// cut it short incorrectly.
(function() {
  function foo(x, y) {
    x = Math.sign(x);
    y = Math.sign(y);
    return Math.min(x * y, 0);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo(1, 0));
  assertEquals(-0, foo(1, -0));
  assertEquals(NaN, foo(NaN, -0));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(1, 0));
  assertEquals(-0, foo(1, -0));
  assertEquals(NaN, foo(NaN, -0));
})();
