async function* f0(a1, a2) {
  const v4 = { value: "f32" };
  for (let v5 = 0; v5 < 5; v5++) {
    for (let i9 = 12, i10 = 10;
      i10;
      (() => {
        i10--;
      })()) {
    }
    const v25 = { maxByteLength: 256 };
    for (let v26 = 0; v26 < 5; v26++) {
      function f27() {
        return f27;
      }
      return f27;
    }
  }
  return f0;
}
__native_PrepareFunctionForOptimization(f0);
f0(f0, f0).next(f0);
const v30 = __native_OptimizeFunctionOnNextCall(f0);
