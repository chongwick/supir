(function TestInlineAllocatedCaller() {
  function g() {
    var caller = g.caller;
    caller.foo = 23;
    assertEquals(23, caller.foo);
    assertEquals(23, g.caller.foo);
    assertSame(caller, g.caller);
  }
  __native_NeverOptimizeFunction(g);

  function f() {
    (function caller() { g() })();
  }

  __native_PrepareFunctionForOptimization(f);
  f();
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
})();
