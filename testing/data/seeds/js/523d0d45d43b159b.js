const v2 = [0.1];
function f3() {
  const v8 = [v2];
  for (const v9 in v8) {
    const v10 = v8[v9];
    const v17 = Object.getPrototypeOf({});
    v10[0] = 0;
    v17.e = v17;
  }
}
f3();
f3();
function f20() {
  const v1 = [0.1];
  return v1.entries().next();
}
__native_PrepareFunctionForOptimization(f20);
__native_PrepareFunctionForOptimization(f3);
f20();
f20();
__native_OptimizeMaglevOnNextCall(f20);
f20();
