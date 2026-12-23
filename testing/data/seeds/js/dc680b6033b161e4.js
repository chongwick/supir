function __f_1() {
    const __v_0 = [];
    __v_0[8] = 4.2;
    for (let __v_1 = 0; __v_1 < 5; __v_1++) {
      let __v_2 = __v_0[4];
      for (let __v_3 = 0; __v_3 < 5; __v_3++) {
        __v_1 = __v_2;
        try {
          __v_2.n();
        } catch (__v_4) {}
        ++__v_2;
      }
    }
}
  __native_PrepareFunctionForOptimization(__f_1);
  __f_1();
  __native_OptimizeFunctionOnNextCall(__f_1);
  __f_1();
