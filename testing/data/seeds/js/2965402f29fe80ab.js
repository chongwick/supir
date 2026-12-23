(function () {
  "use strict";

  // This invalidates the DependOnArrayIteratorProtector.
  Object.defineProperty(Array.prototype, Symbol.iterator, {
    value: function* () {
      yield 42;
    },
  });

  // Introduce an indirection, so that we don't depend on
  // ContextCells constness.
  var log_got_interpreted = null;
  log_got_interpreted = true;

  function log(a) {
    assertEquals(1, arguments.length);
    log_got_interpreted = __native_IsBeingInterpreted();
    return a;
  }
  function foo() {
    return log(...[]);
  }

  __native_PrepareFunctionForOptimization(log);
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(42, foo());
  assertTrue(log_got_interpreted);

  // Compile foo.
  __native_OptimizeFunctionOnNextCall(log);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(42, foo());
  // The call with spread should not have been inlined, because of the
  // generator/iterator.
  assertFalse(log_got_interpreted);
  assertOptimized(foo);
})();
