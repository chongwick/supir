var __v_9690 = function () {};
try {
    (function () {
        __f_1653();
    })()
} catch (__v_9763) {
}
function __f_1653(__v_9774, __v_9775) {
  try {
  } catch (e) {}
    __v_9774[__v_9775 + 4] = 2;
}
(function () {
    __native_PrepareFunctionForOptimization(__f_1653);
    __f_1653(__v_9690, true);
    __native_OptimizeFunctionOnNextCall(__f_1653);
    assertThrows(() => __f_1653(), TypeError);
})();
