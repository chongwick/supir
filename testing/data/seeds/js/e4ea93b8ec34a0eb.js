function __f_1(__v_2, __v_3, __v_4) {
  try {
    __v_2--;
    const __v_5 = Array(  __v_4);
      __v_5.findLastIndex(__v_3);
    Array(__v_2, __v_4);
  } catch (e) {}
}
for (let __v_9 = 0; __v_9 < 5; __v_9++) {
    __f_1(__v_9, __f_1);
    __native_PrepareFunctionForOptimization(__f_1);
    __native_OptimizeFunctionOnNextCall(__f_1);
}
