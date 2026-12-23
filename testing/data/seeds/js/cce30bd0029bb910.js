(function() {
  function foo(o) { o["x"] = 1; }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(() => foo(undefined));
  assertThrows(() => foo(undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(() => foo(undefined));
  assertOptimized(foo);
})();

(function() {
  function foo(o) { o["x"] = 1; }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(() => foo(null));
  assertThrows(() => foo(null));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(() => foo(null));
  assertOptimized(foo);
})();

(function() {
  function foo(o) { return o["x"]; }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(() => foo(undefined));
  assertThrows(() => foo(undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(() => foo(undefined));
  assertOptimized(foo);
})();

(function() {
  function foo(o) { return o["x"]; }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(() => foo(null));
  assertThrows(() => foo(null));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(() => foo(null));
  assertOptimized(foo);
})();

(function() {
  function foo(o) { o.x = 1; }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(() => foo(undefined));
  assertThrows(() => foo(undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(() => foo(undefined));
  assertOptimized(foo);
})();

(function() {
  function foo(o) { o.x = 1; }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(() => foo(null));
  assertThrows(() => foo(null));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(() => foo(null));
  assertOptimized(foo);
})();

(function() {
  function foo(o) { return o.x; }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(() => foo(undefined));
  assertThrows(() => foo(undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(() => foo(undefined));
  assertOptimized(foo);
})();

(function() {
  function foo(o) { return o.x; }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(() => foo(null));
  assertThrows(() => foo(null));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(() => foo(null));
  assertOptimized(foo);
})();
