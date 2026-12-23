function test() {
  let __v_6 = 1;
  let counter = 1;
  for (let __v_7 = __v_6; __v_7 >= __v_6; __v_7 += __v_6) {
    const __v_8 = __v_7++;
    __native_OptimizeOsr();
    __v_6 = __v_6 && __v_7;
    if (++counter > 1000) return;
  }
}
__native_PrepareFunctionForOptimization(test);
test();
