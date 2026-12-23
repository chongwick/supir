function id(a) {
  return a;
}

(function LiteralCompareNullDeopt() {
  function f() {
    return id(null == __native_DeoptimizeNow());
  };
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertTrue(f());
})();

(function LiteralCompareUndefinedDeopt() {
  function f() {
    return id(undefined == __native_DeoptimizeNow());
  };
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertTrue(f());
})();

(function LiteralCompareTypeofDeopt() {
  function f() {
    return id('undefined' == typeof __native_DeoptimizeNow());
  };
  __native_PrepareFunctionForOptimization(f);
  __native_OptimizeFunctionOnNextCall(f);
  assertTrue(f());
})();
