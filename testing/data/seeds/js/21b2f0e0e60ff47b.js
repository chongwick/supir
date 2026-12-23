(function() {
  // We need a function that has a - with feedback Number or
  // NumberOrOddball, but for whose inputs the JSTypedLowering
  // cannot reduce it to NumberSubtract (with SpeculativeToNumber
  // conversions). We achieve this utilizing an object literal
  // indirection here.
  function baz(x) {
    return {x}.x - x;
  }
  baz(null);
  baz(undefined);

  // Now we just need to truncate the result.
  function foo(x) {
    return baz(42) | 0;
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo());
  assertEquals(0, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo());
})();
