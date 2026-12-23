(function() {
  class O {
    get x() {
      return 1;
    }
  }
  var o = new O;

  function foo(o) {
    try {
      return o.x;
    } catch (e) {
      return 0;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo(o));
  assertEquals(1, foo(o));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo(o));
})();

(function() {
  class O {
    get x() {
      __native_DeoptimizeFunction(foo);
      return 1;
    }
  }
  var o = new O;

  function foo(o) {
    try {
      return o.x;
    } catch (e) {
      return 0;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo(o));
  assertEquals(1, foo(o));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo(o));
})();

(function() {
  function bar(x) {
    throw x;
  }

  class O {
    get x() {
      __native_DeoptimizeFunction(foo);
      return bar("x");
    }
  }
  var o = new O;

  function foo(o) {
    try {
      return o.x;
    } catch (e) {
      return 0;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo(o));
  assertEquals(0, foo(o));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(o));
})();
