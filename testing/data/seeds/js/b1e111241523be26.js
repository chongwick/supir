function f0(a1) {
  function f2() {
      return Math.max((a1 | 0) * (2 ** 52), 4294967297);
  }
  let v12 = f2();
  return ~(v12-- + v12);
}
const v16 = __native_PrepareFunctionForOptimization(f0);
f0();
const v18 = __native_OptimizeFunctionOnNextCall(f0);
function f19() {
  f0(1);
  return v16;
}
const v22 = __native_PrepareFunctionForOptimization(f19);
f19();
const v24 = __native_OptimizeFunctionOnNextCall(f19);
f19();
