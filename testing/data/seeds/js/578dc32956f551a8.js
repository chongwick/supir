function __f_2() {
  function __f_3() {
    try {
      // 0n cannot be converted to number, so this throws.
      return "number".charCodeAt(0n);
    } catch (__v_4) {}
    function __f_4() {
      eval();
      try {
      } catch (e) {}
      try {
      } catch (e) {}
    }
    // Cannot %PrepareFunctionForOptimization(__f_4) here; the bug won't repro.
    return __f_4;
  }
  __native_PrepareFunctionForOptimization(__f_3);
  const __v_3 = __f_3();
  __v_3();
}
__native_PrepareFunctionForOptimization(__f_2);
__f_2();
__f_2();
__native_OptimizeFunctionOnNextCall(__f_2);
__f_2();
