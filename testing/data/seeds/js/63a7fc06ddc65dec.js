function f6() {}
__native_PrepareFunctionForOptimization(f6);

function f0() {
  const v8 = Array(f6());
  try { v8.map(); } catch (e) {}
}
__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeMaglevOnNextCall(f0);
f0();
