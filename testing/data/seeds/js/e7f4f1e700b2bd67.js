function osr_peel_no_hoist(n) {
  let s = 0;
  let f = 0.5;
  for (let i = 0; i < n; i++) {
    __native_OptimizeOsr();
    __native_AssertPeeled();
    s += i;
    f += 1.5;
  }
  return s + f;
}
__native_PrepareFunctionForOptimization(osr_peel_no_hoist);
assertEquals(220.5, osr_peel_no_hoist(20));
