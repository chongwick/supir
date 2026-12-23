(function() {
  function foo(x) { return Number.isNaN(x); }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(+undefined));
  assertFalse(foo(undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(+undefined));
  assertFalse(foo(undefined));
})();

(function() {
  function foo(x) { return Number.isNaN(+x); }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(+undefined));
  assertFalse(foo(0));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(+undefined));
  assertFalse(foo(0));
})();

(function() {
  function foo(x) { return Number.isNaN(x|0); }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(+undefined));
  assertFalse(foo(0));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(+undefined));
  assertFalse(foo(0));
})();

(function() {
  function foo(x) { return Number.isNaN("" + x); }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(undefined));
  assertFalse(foo(0));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(undefined));
  assertFalse(foo(0));
})();

(function() {
  function foo(x) { return Number.isNaN(0/0); }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo());
  assertTrue(foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo());
  assertTrue(foo());
})();
