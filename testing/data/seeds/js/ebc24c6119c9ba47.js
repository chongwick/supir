__native_PrepareFunctionForOptimization(__native_GetFunctionForCurrentFrame());

for (let v1 = 0; v1 < 5; v1++) {
  function f2() {
    return f2;
  }
  const v3 = f2.constructor;
  const v4 = new v3();
  v4.b = v3;
  f2.constructor = 2327;
  const v5 = __native_OptimizeOsr();
}
