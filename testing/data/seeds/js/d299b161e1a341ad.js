function ref_err_if_hole(x) {
  switch (x) {
    case 0:
      let v = 17;
    case 1:
      return v;
  }
}

__native_PrepareFunctionForOptimization(ref_err_if_hole);
assertEquals(17, ref_err_if_hole(0));
assertThrows(() => ref_err_if_hole(1), ReferenceError,
            "Cannot access 'v' before initialization");

__native_OptimizeFunctionOnNextCall(ref_err_if_hole);
assertEquals(17, ref_err_if_hole(0));

assertThrows(() => ref_err_if_hole(1), ReferenceError,
            "Cannot access 'v' before initialization");
assertOptimized(ref_err_if_hole);
