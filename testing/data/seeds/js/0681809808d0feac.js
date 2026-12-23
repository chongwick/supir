function branch_on(a) {
  let v = a * 1.35;
  if (v) {
    return 17;
  } else {
    return 42;
  }
}

__native_PrepareFunctionForOptimization(branch_on);
assertEquals(17, branch_on(1.5));
assertEquals(42, branch_on(0));
assertEquals(42, branch_on(NaN));
__native_OptimizeFunctionOnNextCall(branch_on);
assertEquals(17, branch_on(1.5));
assertEquals(42, branch_on(0));
assertEquals(42, branch_on(NaN));
assertOptimized(branch_on);
