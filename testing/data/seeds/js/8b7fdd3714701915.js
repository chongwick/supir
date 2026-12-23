const v24 = new Int32Array(3433);
function f27() {
  return v24;
}
__native_PrepareFunctionForOptimization(f27);
function f54() {
  const v56 = Symbol.constructor;
  let v57 = new f27();
  v57[2952] = v57;
  v56 == v57;
}
__native_PrepareFunctionForOptimization(f54);
f54();
__native_OptimizeMaglevOnNextCall(f54);
f54();
