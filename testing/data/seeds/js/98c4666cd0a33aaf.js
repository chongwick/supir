var zero = 0;

(function ConstantFoldZeroDivZero() {
  function f() {
    return 0 / zero;
  };
  __native_PrepareFunctionForOptimization(f);
  assertTrue(isNaN(f()));
  assertTrue(isNaN(f()));
  __native_OptimizeFunctionOnNextCall(f);
  assertTrue(isNaN(f()));
})();

(function ConstantFoldMinusZeroDivZero() {
  function f() {
    return -0 / zero;
  };
  __native_PrepareFunctionForOptimization(f);
  assertTrue(isNaN(f()));
  assertTrue(isNaN(f()));
  __native_OptimizeFunctionOnNextCall(f);
  assertTrue(isNaN(f()));
})();

(function ConstantFoldNaNDivZero() {
  function f() {
    return NaN / 0;
  };
  __native_PrepareFunctionForOptimization(f);
  assertTrue(isNaN(f()));
  assertTrue(isNaN(f()));
  __native_OptimizeFunctionOnNextCall(f);
  assertTrue(isNaN(f()));
})();
