function* __f_0(__v_1) {
  for (let __v_2 = 0; __v_2 < __v_1; __v_2++) {
    for (let __v_3 = 0; __v_3 < __v_1; __v_3++) {
      Math.acos(false);
      yield __v_2 * 10 + __v_3;
    }
  }
}
__native_PrepareFunctionForOptimization(__f_0);
let __v_0 = __f_0(4);
__v_0.next().value;
__native_OptimizeFunctionOnNextCall(__f_0);
__v_0 = __f_0();
