(function() {
  function foo(o) { return Object.is(o, -0); }
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(-0));
  assertFalse(foo(0));
  assertFalse(foo(NaN));
  assertFalse(foo(''));
  assertFalse(foo([]));
  assertFalse(foo({}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(-0));
  assertFalse(foo(0));
  assertFalse(foo(NaN));
  assertFalse(foo(''));
  assertFalse(foo([]));
  assertFalse(foo({}));
})();

(function() {
  function foo(o) { return Object.is(-0, o); }
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(-0));
  assertFalse(foo(0));
  assertFalse(foo(NaN));
  assertFalse(foo(''));
  assertFalse(foo([]));
  assertFalse(foo({}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(-0));
  assertFalse(foo(0));
  assertFalse(foo(NaN));
  assertFalse(foo(''));
  assertFalse(foo([]));
  assertFalse(foo({}));
})();

(function() {
  function foo(o) { return Object.is(+o, -0); }
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(-0));
  assertFalse(foo(0));
  assertFalse(foo(NaN));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(-0));
  assertFalse(foo(0));
  assertFalse(foo(NaN));
})();

(function() {
  function foo(o) { return Object.is(-0, +o); }
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(-0));
  assertFalse(foo(0));
  assertFalse(foo(NaN));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(-0));
  assertFalse(foo(0));
  assertFalse(foo(NaN));
})();

(function() {
  function foo(o) { return Object.is(o, NaN); }
  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(-0));
  assertFalse(foo(0));
  assertTrue(foo(NaN));
  assertFalse(foo(''));
  assertFalse(foo([]));
  assertFalse(foo({}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(-0));
  assertFalse(foo(0));
  assertTrue(foo(NaN));
  assertFalse(foo(''));
  assertFalse(foo([]));
  assertFalse(foo({}));
})();

(function() {
  function foo(o) { return Object.is(NaN, o); }
  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(-0));
  assertFalse(foo(0));
  assertTrue(foo(NaN));
  assertFalse(foo(''));
  assertFalse(foo([]));
  assertFalse(foo({}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(-0));
  assertFalse(foo(0));
  assertTrue(foo(NaN));
  assertFalse(foo(''));
  assertFalse(foo([]));
  assertFalse(foo({}));
})();

(function() {
  function foo(o) { return Object.is(+o, NaN); }
  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(-0));
  assertFalse(foo(0));
  assertTrue(foo(NaN));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(-0));
  assertFalse(foo(0));
  assertTrue(foo(NaN));
})();

(function() {
  function foo(o) { return Object.is(NaN, +o); }
  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(-0));
  assertFalse(foo(0));
  assertTrue(foo(NaN));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(-0));
  assertFalse(foo(0));
  assertTrue(foo(NaN));
})();

(function() {
  function foo(o) { return Object.is(`${o}`, "foo"); }
  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo("bar"));
  assertTrue(foo("foo"));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo("bar"));
  assertTrue(foo("foo"));
})();

(function() {
  function foo(o) { return Object.is(String(o), "foo"); }
  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo("bar"));
  assertTrue(foo("foo"));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo("bar"));
  assertTrue(foo("foo"));
})();

(function() {
  function foo(o) { return Object.is(o, o); }
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(-0));
  assertTrue(foo(0));
  assertTrue(foo(NaN));
  assertTrue(foo(''));
  assertTrue(foo([]));
  assertTrue(foo({}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(-0));
  assertTrue(foo(0));
  assertTrue(foo(NaN));
  assertTrue(foo(''));
  assertTrue(foo([]));
  assertTrue(foo({}));
})();

(function() {
  function foo(o) { return Object.is(o|0, 0); }
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(0));
  assertTrue(foo(-0));
  assertTrue(foo(NaN));
  assertFalse(foo(1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo(0));
  assertTrue(foo(-0));
  assertTrue(foo(NaN));
  assertFalse(foo(1));
})();

(function() {
  const s = Symbol();
  function foo() { return Object.is(s, Symbol()); }
  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo());
  assertFalse(foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo());
})();

(function() {
  function foo(a, b) { return Object.is(+a, +b); }
  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(1, 2));
  assertFalse(foo(0, -0));
  assertFalse(foo(-0, 0));
  assertFalse(foo(-0, 1));
  assertFalse(foo(-0, 1));
  assertFalse(foo(-Infinity, Infinity));
  assertTrue(foo(0, 0));
  assertTrue(foo(0.1, 0.1));
  assertTrue(foo(Infinity, Infinity));
  assertTrue(foo(-0, -0));
  assertTrue(foo(NaN, NaN));
  assertFalse(foo(Infinity, NaN));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(1, 2));
  assertFalse(foo(0, -0));
  assertFalse(foo(-0, 0));
  assertFalse(foo(-0, 1));
  assertFalse(foo(-0, 1));
  assertFalse(foo(-Infinity, Infinity));
  assertTrue(foo(0, 0));
  assertTrue(foo(0.1, 0.1));
  assertTrue(foo(Infinity, Infinity));
  assertTrue(foo(-0, -0));
  assertTrue(foo(NaN, NaN));
  assertFalse(foo(Infinity, NaN));
})();
