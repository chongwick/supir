function __f_14() {
    let __v_210 = 0;
    let __v_211 = -1;
    (function __f_46() {
      let __v_212 = -1;
      function __f_47() {
        __v_211;
        __v_212;
        __v_210 = 1;
      }
      return __f_47;
    })()();
    return __v_210;
}
__native_PrepareFunctionForOptimization(__f_14);
__f_14();
__f_14();
__native_OptimizeMaglevOnNextCall(__f_14);
assertEquals(1, __f_14());
