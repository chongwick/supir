(function TestMaterializeTargetOfInterpretedFrame() {
  function f(x) {
    function g() {
      __native__DeoptimizeNow();
      return x + 1;
    }
    return g();
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals(24, f(23));
  assertEquals(43, f(42));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(66, f(65));
})();

(function TestMaterializeTargetOfArgumentsAdaptorFrame() {
  function f(x) {
    function g(a, b, c) {
      __native__DeoptimizeNow();
      return x + 1;
    }
    return g();
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals(24, f(23));
  assertEquals(43, f(42));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(66, f(65));
})();

(function TestMaterializeTargetOfConstructStubFrame() {
  function f(x) {
    function g() {
      __native__DeoptimizeNow();
      this.val = x + 1;
    }
    return new g();
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals({ val: 24 }, f(23));
  assertEquals({ val: 43 }, f(42));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals({ val: 66 }, f(65));
})();
