(function() {
  "use strict";
  function A() {}
  function foo() { return Reflect.construct(A); }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo);
  assertThrows(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo);
})();
(function() {
  "use strict";
  function A(x) { this.x = x; }
  function foo() { return Reflect.construct(A, arguments); }

  __native_PrepareFunctionForOptimization(foo);
  assertInstanceof(foo(), A);
  assertInstanceof(foo(), A);
  assertEquals(1, foo(1).x);
  __native_OptimizeFunctionOnNextCall(foo);
  assertInstanceof(foo(), A);
  assertEquals(1, foo(1).x);
})();
(function() {
  "use strict";
  function A(x) { this.x = x; }
  function foo() { return Reflect.construct(A, arguments, A, A); }

  __native_PrepareFunctionForOptimization(foo);
  assertInstanceof(foo(), A);
  assertInstanceof(foo(), A);
  assertEquals(1, foo(1).x);
  __native_OptimizeFunctionOnNextCall(foo);
  assertInstanceof(foo(), A);
  assertEquals(1, foo(1).x);
})();

// Test Reflect.construct within try/catch.
(function() {
  "use strict";
  function foo(bar) {
    try {
      return Reflect.construct(bar, arguments, bar);
    } catch (e) {
      return 1;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo());
  assertEquals(1, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo());
})();
(function() {
  "use strict";
  function foo(bar) {
    try {
      return Reflect.construct(bar, bar, bar);
    } catch (e) {
      return 1;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo());
  assertEquals(1, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo());
})();

// Test proper order of constructor check(s) and array-like iteration.
(function() {
  var dummy_length_counter = 0;
  var dummy = { get length() { ++dummy_length_counter; return 0; } };

  function foo() {
    return Reflect.construct(undefined, dummy, undefined);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
  assertEquals(0, dummy_length_counter);
})();
(function() {
  var dummy_length_counter = 0;
  var dummy = { get length() { ++dummy_length_counter; return 0; } };

  function foo() {
    return Reflect.construct(undefined, dummy);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
  assertEquals(0, dummy_length_counter);
})();
(function() {
  var dummy_length_counter = 0;
  var dummy = { get length() { ++dummy_length_counter; return 0; } };

  function foo() {
    return Reflect.construct(null, dummy, null);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
  assertEquals(0, dummy_length_counter);
})();(function() {
  var dummy_length_counter = 0;
  var dummy = { get length() { ++dummy_length_counter; return 0; } };

  function foo() {
    return Reflect.construct(null, dummy);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
  assertEquals(0, dummy_length_counter);
})();

// Test Reflect.construct with Object and a generator newTarget that already
// has an initial map.
(function() {
  "use strict";

  function test(gen) {
    gen();
    function construct(newTarget) {
      return Reflect.construct(Object, arguments, newTarget);
    }
    function caller() {
      return construct(gen);
    }
    __native_PrepareFunctionForOptimization(construct);
    __native_PrepareFunctionForOptimization(caller);
    assertInstanceof(construct(Object), Object);
    assertThrows(caller, TypeError);
    __native_OptimizeFunctionOnNextCall(caller);
    assertThrows(caller, TypeError);
  }

  function* syncGen() {
    yield 1;
  }
  async function* asyncGen() {
    yield 1;
  }
  const conciseGen = {
    *m() {
      yield 1;
    }
  }.m;
  const asyncConciseGen = {
    async *m() {
      yield 1;
    }
  }.m;

  test(syncGen);
  test(asyncGen);
  test(conciseGen);
  test(asyncConciseGen);
})();
