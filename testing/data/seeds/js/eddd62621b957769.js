let x = 42;

(function() {
  function foo(a) {
    x = a;
    return x;
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(42, foo(42));
  assertEquals(42, foo(42));
  __native_OptimizeMaglevOnNextCall(foo);
  assertEquals(42, foo(42));
  assertOptimized(foo);

  // No deopt.
  x = 4;
  foo(5);
  assertEquals(5, foo(5));
  assertOptimized(foo);

  // No deopt due to transition to MutableHeapNumber cell.
  x = 4.2;
  assertOptimized(foo);
  assertEquals(5.2, foo(5.2));

  // It shouldn't deopt.
  x = {};
  assertOptimized(foo);
})();
