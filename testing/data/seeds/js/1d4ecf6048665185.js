(function TestOptimizedFastExpm1MinusZero() {
  function foo() {
    return Object.is(Math.expm1(-0), -0);
  };
  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertTrue(foo());
})();

(function TestOptimizedExpm1MinusZeroSlowPath() {
  function f(x) {
    return Object.is(Math.expm1(x), -0);
  };
  __native_PrepareFunctionForOptimization(f);
  function g() {
    return f(-0);
  };
  __native_PrepareFunctionForOptimization(g);
  f(0);
  // Compile function optimistically for numbers (with fast inlined
  // path for Math.expm1).
  __native_OptimizeFunctionOnNextCall(f);
  // Invalidate the optimistic assumption, deopting and marking non-number
  // input feedback in the call IC.
  f("0");
  // Optimize again, now with non-lowered call to Math.expm1.
  assertTrue(g());
  __native_OptimizeFunctionOnNextCall(g);
  assertTrue(g());
})();
