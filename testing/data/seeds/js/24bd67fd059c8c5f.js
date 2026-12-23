(function() {
  function f(x) {
    return String.fromCharCode(x >>> 24);
  };

  var e = 0x41000001;

  __native_PrepareFunctionForOptimization(f);
  f(e);
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("A", f(e));
})();

(function() {
  function f(x) {
    return (x >>> 24) & 0xffff;
  };

  __native_PrepareFunctionForOptimization(f);
  f(1);
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(0, f(1));
  assertEquals(100, f((100 << 24) + 42));
})();
