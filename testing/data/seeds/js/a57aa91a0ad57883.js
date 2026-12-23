function f0() {
  function f1(a2, a3) {
    for (let v4 = 0; v4 < 5; v4++) {
      v4++;
      a3 = Math.min(a3, v4);
    }
    return f0;
  }
  const v11 = f1(0, 1);
  f1(31960, f1);
  return v11;
}
__native_PrepareFunctionForOptimization(f0);
f0();
f0();
__native_OptimizeMaglevOnNextCall(f0);
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
