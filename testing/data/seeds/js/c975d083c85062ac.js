function f() {
  return typeof null === "object";
};
__native_PrepareFunctionForOptimization(f);
;
__native_OptimizeFunctionOnNextCall(f);
assertTrue(f());
