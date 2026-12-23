function f0() {
  const t1 = [];
  t1[10000] = 1;
}

__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
