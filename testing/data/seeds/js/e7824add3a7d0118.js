(function() {
  const const_args = [1, 2];
  function target(a, b) {
    return a + b;
  }
  function foo() {
    return target.apply(null, const_args);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(3, foo());
  assertEquals(3, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(3, foo());
  assertOptimized(foo);

  // Mutating the length of the constant array should trigger a deopt check.
  const_args.push(3);
  assertEquals(3, foo());
  assertUnoptimized(foo);
})();
