function __f_2() {
    var __v_1 = {
      get: function () {
        __v_0[__getRandomProperty()] = __v_1;
      }
    };
}
__native_PrepareFunctionForOptimization(__f_2);
__native_OptimizeFunctionOnNextCall(__f_2);
__f_2();
