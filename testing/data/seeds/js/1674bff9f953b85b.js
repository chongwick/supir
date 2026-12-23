function v0() {
  let v7 = -4294967295;
  try {
    for (let v11 = 0; v11 < 8; v11++) {
      const v13 = Symbol.isConcatSpreadable;
      const v14 = v11 && v13;
      const v15 = v7 <= v14;
      for (var i = 0; i < 10; i++) {}
    }
  } catch (v20) {
  }
};
__native_PrepareFunctionForOptimization(v0);
v0();
v0();
__native_OptimizeFunctionOnNextCall(v0);
v0();
