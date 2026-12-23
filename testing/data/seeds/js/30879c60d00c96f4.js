function f0() {
  try {
    ([f0,f0]).forEach(undefined);
    class C4 {
      [undefined];
    }
  } catch(e5) {
  }
  return f0;
}
const v6 = __native_PrepareFunctionForOptimization(f0);
f0();
const v8 = __native_OptimizeMaglevOnNextCall(f0);
f0();
