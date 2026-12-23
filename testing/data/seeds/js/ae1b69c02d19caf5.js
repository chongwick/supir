(function TestProtoDeopt() {
  var proto = {};

  function deoptMe() {
    __native_DeoptimizeFunction(f);
    return proto;
  }

  function checkObject(name, value, o) {
    assertSame(proto, Object.getPrototypeOf(o));
    assertTrue(o.hasOwnProperty(name));
    assertEquals(value, o[name]);
  }

  function f(name, value) {
    return { [name]: value, __proto__: deoptMe() };
  }

  __native_PrepareFunctionForOptimization(f);
  checkObject("a", 1, f("a", 1));
  checkObject("b", 2, f("b", 2));
  __native_OptimizeFunctionOnNextCall(f);
  checkObject("c", 3, f("c", 3));
})();
