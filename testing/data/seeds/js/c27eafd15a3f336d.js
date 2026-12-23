(function() {
  function foo() { return Math.imul(); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo());
  assertEquals(0, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo());
})();

// Test Math.imul() with only one input.
(function() {
  function foo(x) { return Math.imul(x); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo(1));
  assertEquals(0, foo(2));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(3));
})();

// Test Math.imul() with wrong types.
(function() {
  function foo(x, y) { return Math.imul(x, y); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo(null, 1));
  assertEquals(0, foo(2, undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(null, 1));
  assertEquals(0, foo(2, undefined));
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(null, 1));
  assertEquals(0, foo(2, undefined));
  assertOptimized(foo);
})();

// Test Math.imul() with signed integers (statically known).
(function() {
  function foo(x, y) { return Math.imul(x|0, y|0); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo(1, 1));
  assertEquals(2, foo(2, 1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo(1, 1));
  assertEquals(2, foo(2, 1));
  assertOptimized(foo);
})();

// Test Math.imul() with unsigned integers (statically known).
(function() {
  function foo(x, y) { return Math.imul(x>>>0, y>>>0); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo(1, 1));
  assertEquals(2, foo(2, 1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo(1, 1));
  assertEquals(2, foo(2, 1));
  assertOptimized(foo);
})();

// Test Math.imul() with floating-point numbers.
(function() {
  function foo(x, y) { return Math.imul(x, y); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo(1.1, 1.1));
  assertEquals(2, foo(2.1, 1.1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo(1.1, 1.1));
  assertEquals(2, foo(2.1, 1.1));
  assertOptimized(foo);
})();
