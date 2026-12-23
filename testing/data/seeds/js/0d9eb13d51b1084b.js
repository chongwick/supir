function f(dv) {
  try {
    for (let i = -1; i < 1; ++i) {
      try {
        dv.setUint16(i % 1);
      } catch (e) {}
    }
  } catch (e) {}
}
const data_view = new DataView(new ArrayBuffer());

__native_PrepareFunctionForOptimization(f);
f(data_view);
__native_OptimizeFunctionOnNextCall(f);
f();
