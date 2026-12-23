(function() {
  function foo(a) { return a.pop(); }

  var x = {};
  var a = [x,x,];

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(x, foo(a));
  assertEquals(x, foo(a));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(undefined, foo(a));
  assertOptimized(foo);
})();

(function() {
  function foo(a) { return a.pop(); }

  var x = 0;
  var a = [x,x,];

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(x, foo(a));
  assertEquals(x, foo(a));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(undefined, foo(a));
  assertOptimized(foo);
})();

(function() {
  function foo(a) { return a.pop(); }

  var x = 0;
  var a = [x,x,x];

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(x, foo(a));
  assertEquals(x, foo(a));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(x, foo(a));
  assertOptimized(foo);
})();

(function() {
  function foo(a) { return a.pop(); }

  var x = {};
  var a = [x,x,x];

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(x, foo(a));
  assertEquals(x, foo(a));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(x, foo(a));
  assertOptimized(foo);
})();

(function() {
  function foo(a) { return a.pop(); }

  var a = [,,];

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(undefined, foo(a));
  assertEquals(undefined, foo(a));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(undefined, foo(a));
  assertOptimized(foo);
})();

(function() {
  var pop = Array.prototype.pop;

  function foo(a) { return a.pop(); }

  var a = [1, 2, 3];

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(3, foo(a));
  assertEquals(2, foo(a));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo(a));
  assertOptimized(foo);
})();
