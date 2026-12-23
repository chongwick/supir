function f1() {
    let v2 = 1;
    let v3 = 0;
    for (let i4 = v2; v2 >>> i4, f1; i4 += v2) {
      if (v3 == 10) {
        __native_OptimizeOsr();
      }
      if (v3 == 40) {
          break;
      }
      v2 = v2 && i4;
      v3++;
    }
}
__native_PrepareFunctionForOptimization(f1);
f1();
