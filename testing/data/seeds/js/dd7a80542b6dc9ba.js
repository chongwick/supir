(function () {
  "use strict";
  // Introduce an indirection, so that we don't depend on
  // ContextCells constness.
  var log_got_interpreted = null;
  log_got_interpreted = true;
  __native_NeverOptimizeFunction(assertEquals);

  function log(a) {
    assertEquals(1, arguments.length);
    log_got_interpreted = __native_IsBeingInterpreted();
    return a;
  }
  function foo() {
    return log(...[1]);
  }

  __native_PrepareFunctionForOptimization(log);
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo());
  assertTrue(log_got_interpreted);

  // Compile foo.
  __native_OptimizeFunctionOnNextCall(log);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo());
  // The call with spread should have been inlined.
  assertFalse(log_got_interpreted);
  assertOptimized(foo);
  __native_PrepareFunctionForOptimization(foo);

  // This invalidates the DependOnArrayIteratorProtector and causes deopt.
  Object.defineProperty(Array.prototype, Symbol.iterator, {
    value: function* () {
      yield 42;
    },
  });

  // Now we expect the value yielded by the generator.
  assertUnoptimized(foo);
  assertEquals(42, foo());
  assertFalse(log_got_interpreted);

  // Recompile 'foo'.
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(42, foo());
  // The call with spread will not be inlined because we have redefined the
  // array iterator.
  assertFalse(log_got_interpreted);
  assertOptimized(foo);
})();
