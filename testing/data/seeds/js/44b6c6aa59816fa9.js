function __f_3() {
  const __v_11 = "//" + Array().join();
  const __v_12 = "'use strict';" + "var x = 23;";
  const __v_13 = __v_12 + "var f = function bozo1() {" + "  return x;" + "};" + "f;" + __v_11;
  assertTrue(
      __v_13.substr("f;") ==
      "'use strict';var x = 23;var f = function bozo1() {  return x;};f;//");
  eval();
}
__f_3();
const __v_9 = __native_PrepareFunctionForOptimization(__f_3);
const __v_10 = __native_OptimizeFunctionOnNextCall(__f_3);
__f_3();
