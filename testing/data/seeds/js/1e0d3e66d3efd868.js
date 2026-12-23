function f0() {
  const v3 = [2.0, , {}];
  function f5(a7) {
    a7.join().concat(a7);
    ~a7[0];
    const o12 = {
      __proto__: v3,
    };
  }
  f5(v3);
}
__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
