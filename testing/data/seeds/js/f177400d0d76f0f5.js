function f0() {
  for (const v2 of "charCodeAt") {
    for (let v3 = 0; v3 < 5; v3++) {
      const v4 = ~v3;
      function f5() {
        return v4;
      }
      f5();
      const v9 = (-2147483649n).constructor;
      try { v9.asUintN(1, v9); } catch (e) {}
    }
  }
}

__native_PrepareFunctionForOptimization(f0);
f0();
f0();

__native_OptimizeFunctionOnNextCall(f0);
f0();
