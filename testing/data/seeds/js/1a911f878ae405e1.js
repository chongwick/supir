(function() {
  function foo(x, y) { return x === y; }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(0.1, 0.1));
  assertTrue(foo(undefined, undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(undefined, undefined));
})();
