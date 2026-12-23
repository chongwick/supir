function f6(a10) {
    const v11 = __native_WasmStruct();
    v11[a10];
    return v11;
}
function outer() {
  for (let i = 0; i < 10; i++) {
    f6(4);
  }
  for (let i = 0; i < 10; i++) {
    f6("string");
    if (i == 2) __native_OptimizeOsr(0);
  }
}
__native_PrepareFunctionForOptimization(outer);
outer();

// Regression test for issue 422320283, which was very similar:

function f0() {
  const v3 = __native_WasmStruct();
  function f5(v3, a6) {
    v3[a6];
  }
  f5(v3, "a");
  f5(v3, "b");
}
__native_PrepareFunctionForOptimization(f0);
f0();
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();

// Issue 424245314: KeyedHasIC should not misclassify its feedback.

function f4() {
    const v9 = __native_WasmArray();
    return 8 in v9;
}
__native_PrepareFunctionForOptimization(f4);
f4();
f4();
__native_OptimizeFunctionOnNextCall(f4);
f4();
