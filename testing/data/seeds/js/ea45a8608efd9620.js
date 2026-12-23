function __f_1(__v_5) {
    var __v_6 = 0;
    var __v_8 = 35;
  try {
    while (__v_8-- > 31) {
        if (__v_6++ == __v_5) try {
        } catch (e) {}
        // Note, the %OptimizeOsr() is dead code. Not sure if needed to
        // reproduce.
        if (__v_6++ == __v_5) __native_OptimizeOsr();
    }
  } catch (e) {}
        if (__v_6++ == __v_5) try {
        } catch (e) {}
}

__native_PrepareFunctionForOptimization(__f_1);
for (var __v_4 = 0; __v_4 < 13; __v_4++) {
 __f_1();
}
