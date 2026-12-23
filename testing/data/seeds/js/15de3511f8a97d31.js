const topLevel = __native_GetFunctionForCurrentFrame();
__native_PrepareFunctionForOptimization(topLevel);

for (let v1 = 0; v1 < 5; v1++) {
  try {
    typeof globalThis;
    v1 = NaN;
    (() => {
      function f7() {
        for (let v9 = 0; v9 < 2; v9++) {
          globalThis & globalThis;
        }
        return f7;
      }
      f7().call(1, f7);
      __native_OptimizeOsr(1);
      throw 1;
    })();
  } catch (e) {
  }
}
