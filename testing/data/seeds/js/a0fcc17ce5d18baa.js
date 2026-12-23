function __wrapTC(permissive = true) {}
function __f_0() {
  for (let __v_1 = 0; __v_1 < 5; __v_1++) {
    const __v_2 = __wrapTC();
    ({ "g": __v_0 } = "c");
    Math.atanh(__v_0);
  }
}
__native_PrepareFunctionForOptimization(__f_0);
__native_PrepareFunctionForOptimization(__wrapTC);
__f_0();
__native_OptimizeMaglevOnNextCall(__f_0);
__f_0();
