(function BinopInEffectContextDeoptAndOsr() {
  function f(a, deopt, osr) {
    var result = (a + 10, "result");
    var dummy = deopt + 0;
    for (var i = 0; osr && i < 2; i++) {
      __native_PrepareFunctionForOptimization(f);
      __native_OptimizeOsr();
    }
    return result;
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals("result", f(true, 3, false));
  assertEquals("result", f(true, 3, false));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("result", f(true, "foo", true));
})();


(function BinopInEffectContextLazyDeopt() {
  function deopt_f() {
    __native_DeoptimizeFunction(f);
    return "dummy";
  }

  function h() {
    return { toString : deopt_f };
  }

  function g(x) {
  }

  function f() {
    return g(void(h() + ""));
  };
  __native_PrepareFunctionForOptimization(f);

  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
})();
