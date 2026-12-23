function f0() {
  return Array(([f0,f0,f0])[1]).indexOf();
}

__native_PrepareFunctionForOptimization(f0);
f0();
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
