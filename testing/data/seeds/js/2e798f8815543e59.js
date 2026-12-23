function storeAndLoadConstant() {
  let v = new Float16Array(1);
  v[0] = 1;
  return v[0];
}

__native_PrepareFunctionForOptimization(storeAndLoadConstant);
const x = storeAndLoadConstant();
__native_OptimizeFunctionOnNextCall(storeAndLoadConstant);
assertEquals(x, storeAndLoadConstant());
