function __wrapTC(f, permissive = true) {
  try { return f(); } catch (e) {}
}

function __f_1() {
  for (let __v_7 = 0; __v_7 < 5; __v_7++) {
    const __v_8 = __wrapTC(() => [0.596903954456784,,][1]);
    const __v_9 = __wrapTC(() => __v_8 % -65536);
    Math.atanh(__v_8);
    if (__v_8 != null && typeof __v_8 == "object") Object.__getRandomProperty(), {};
    __native_OptimizeOsr();
  }
}

__native_PrepareFunctionForOptimization(__f_1);
__f_1();
__f_1();
__native_OptimizeFunctionOnNextCall(__f_1);
__f_1();
