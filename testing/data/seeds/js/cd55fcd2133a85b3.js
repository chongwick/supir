(function testCapturedArguments() {
  function h() {
    return g.arguments[0];
  }

  function g(x) {
    return h();
  }

  function f() {
    var l = { y : { z : 4 }, x : 2 }
    var r = g(l);
    assertEquals(2, r.x);
    assertEquals(2, l.x);
    l.x = 3;
    l.y.z = 5;
    // Test that the arguments object is properly
    // aliased
    assertEquals(3, r.x);
    assertEquals(3, l.x);
    assertEquals(5, r.y.z);
  }

  __native_PrepareFunctionForOptimization(f);
  f(); f(); f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
})();


// Get the arguments object twice, test aliasing
(function testTwoCapturedArguments() {
  function h() {
    return g.arguments[0];
  }

  function i() {
    return g.arguments[0];
  }

  function g(x) {
    return {h : h() , i : i()};
  }

  function f() {
    var l = { y : { z : 4 }, x : 2 }
    var r = g(l);
    assertEquals(2, r.h.x)
    l.y.z = 3;
    assertEquals(3, r.h.y.z);
    assertEquals(3, r.i.y.z);
  }

  __native_PrepareFunctionForOptimization(f);
  f(); f(); f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
})();


// Nested arguments object test
(function testTwoCapturedArgumentsNested() {
  function i() {
    return { gx : g.arguments[0], hx : h.arguments[0] };
  }

  function h(x) {
    return i();
  }

  function g(x) {
    return h(x.y);
  }

  function f() {
    var l = { y : { z : 4 }, x : 2 }
    var r = g(l);
    assertEquals(2, r.gx.x)
    assertEquals(4, r.gx.y.z)
    assertEquals(4, r.hx.z)
    l.y.z = 3;
    assertEquals(3, r.gx.y.z)
    assertEquals(3, r.hx.z)
    assertEquals(3, l.y.z)
  }

  __native_PrepareFunctionForOptimization(f);
  f(); f(); f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f(); f();
})();


// Nested arguments object test with different inlining
(function testTwoCapturedArgumentsNested2() {
  function i() {
    return { gx : g.arguments[0], hx : h.arguments[0] };
  }

  function h(x) {
    return i();
  }

  function g(x) {
    return h(x.y);
  }

  function f() {
    var l = { y : { z : 4 }, x : 2 }
    var r = g(l);
    assertEquals(2, r.gx.x)
    assertEquals(4, r.gx.y.z)
    assertEquals(4, r.hx.z)
    l.y.z = 3;
    assertEquals(3, r.gx.y.z)
    assertEquals(3, r.hx.z)
    assertEquals(3, l.y.z)
  }

  __native_PrepareFunctionForOptimization(f);
  __native_NeverOptimizeFunction(i);
  f(); f(); f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f(); f();
})();


// Multiple captured argument test
(function testTwoArgumentsCapture() {
  function h() {
    return { a : g.arguments[1], b : g.arguments[0] };
  }

  function g(x, y) {
    return h();
  }

  function f() {
    var l = { y : { z : 4 }, x : 2 }
    var k = { t : { u : 3 } };
    var r = g(k, l);
    assertEquals(2, r.a.x)
    assertEquals(4, r.a.y.z)
    assertEquals(3, r.b.t.u)
    l.y.z = 6;
    r.b.t.u = 7;
    assertEquals(6, r.a.y.z)
    assertEquals(7, k.t.u)
  }

  __native_PrepareFunctionForOptimization(f);
  f(); f(); f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f(); f();
})();

// Test variable index access to strict arguments
// with up to 2 elements.
(function testArgumentsVariableIndexStrict() {
  function g() {
    "use strict";
    var s = 0;
    for (var i = 0; i < arguments.length; ++i) s += arguments[i];
    return s;
  }

  function f(x, y) {
    // (a) arguments[i] is dead code since arguments.length is 0.
    const a = g();
    // (b) arguments[i] always yields the first element.
    const b = g(x);
    // (c) arguments[i] can yield either x or y.
    const c = g(x, y);
    return a + b + c;
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(4, f(1, 2));
  assertEquals(5, f(2, 1));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(4, f(1, 2));
  assertEquals(5, f(2, 1));
})();

// Test variable index access to sloppy arguments
// with up to 2 elements.
(function testArgumentsVariableIndexSloppy() {
  function g() {
    var s = 0;
    for (var i = 0; i < arguments.length; ++i) s += arguments[i];
    return s;
  }

  function f(x, y) {
    // (a) arguments[i] is dead code since arguments.length is 0.
    const a = g();
    // (b) arguments[i] always yields the first element.
    const b = g(x);
    // (c) arguments[i] can yield either x or y.
    const c = g(x, y);
    return a + b + c;
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(4, f(1, 2));
  assertEquals(5, f(2, 1));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(4, f(1, 2));
  assertEquals(5, f(2, 1));
})();
