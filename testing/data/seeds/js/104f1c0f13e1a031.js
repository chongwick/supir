function __f_12() {
  const __v_38 = [];
  __v_38[8] = 4.2;
  for (let __v_39 = 0; __v_39 < 5; __v_39++) {
    let __v_40 = __v_38[4];
    for (let __v_41 = 0; __v_41 < 5; __v_41++) {
      __v_39 = __v_40;
      try {
        __v_40.n();
      } catch (__v_42) {}
      ++__v_40;
    }
  }
}
  __native_PrepareFunctionForOptimization(__f_12);
  __f_12();
  __native_OptimizeFunctionOnNextCall(__f_12);
  __f_12();
