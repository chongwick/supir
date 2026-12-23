function f0() {
  const v0 = [];
  v0.d = undefined;
  function f1(v3) {
    v3.d = v3;
  }
  __native_PrepareFunctionForOptimization(f1);
  [0, v0].reduceRight(f1);
}
__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
