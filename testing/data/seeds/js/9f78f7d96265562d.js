(function() {
  function foo(a, v) {
    a[0] = v & 0xff;
  }

  __native_PrepareFunctionForOptimization(foo);
  var a = new Uint8ClampedArray(4);
  foo(a, 1);
  foo(a, 2);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(a, 256);
  assertOptimized(foo);
  assertEquals(0, a[0]);
})();

(function() {
  function foo(a, v) {
    a[0] = v >>> 0;
  }

  __native_PrepareFunctionForOptimization(foo);
  var a = new Uint8ClampedArray(4);
  foo(a, 1);
  foo(a, 2);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(a, 256);
  assertOptimized(foo);
  assertEquals(255, a[0]);
})();

(function() {
  function foo(a, v) {
    a[0] = v | 0;
  }

  __native_PrepareFunctionForOptimization(foo);
  var a = new Uint8ClampedArray(4);
  foo(a, 1);
  foo(a, 2);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(a, 256);
  assertOptimized(foo);
  assertEquals(255, a[0]);
  foo(a, -1);
  assertOptimized(foo);
  assertEquals(0, a[0]);
})();

(function() {
  function foo(a, v) {
    a[0] = v;
  }

  __native_PrepareFunctionForOptimization(foo);
  var a = new Uint8ClampedArray(4);
  foo(a, 1);
  foo(a, 2);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(a, Infinity);
  assertOptimized(foo);
  assertEquals(255, a[0]);
  foo(a, -Infinity);
  assertOptimized(foo);
  assertEquals(0, a[0]);
  foo(a, 0.5);
  assertOptimized(foo);
  assertEquals(0, a[0]);
  foo(a, 1.5);
  assertOptimized(foo);
  assertEquals(2, a[0]);
})();
