function test(cond, cond2) {
  let base = { a: 0 };
  let y = 0;
  if (cond) {
    base.a = 1;
  } else {
    base.a = 2;
  }
  while (cond2) {
    y = base.a;
    base.a = y + 1;
    cond2 = false;
  }
  return y;
}

__native_PrepareFunctionForOptimization(test);
assertEquals(1, test(true, true));
assertEquals(2, test(false, true));
__native_OptimizeFunctionOnNextCall(test);
assertEquals(1, test(true, true));
