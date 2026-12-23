var __v_4 = new DataView(new ArrayBuffer());
function __f_4(__v_7, __v_8, __v_9) {
  try {
    var __v_10 = new Array(__v_8);
    var __v_11 = new __v_7();
    for (var __v_12 = 0; __v_12 < __v_8; ++__v_12) {
      __v_11[__v_12] = __v_10[__v_12] = __v_9 === false ? __v_4 : __v_8 % __v_9;
    }
    var __v_13 = new __v_4();
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(__f_4);
var __v_16 = 1;
__f_4(Uint32Array, __v_16, Math.pow());
__native_OptimizeFunctionOnNextCall(__f_4);
__f_4();
