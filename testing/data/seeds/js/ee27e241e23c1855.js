function f(x) {
  let c = x | -6;
  switch (c) {
    case 0:
    case 1:
    case 2:
    case 3:
    case 4:
    case -5: return 3;
  }
  return 0;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(0, f(-2147483648));
assertEquals(3, f(-2127484783));
__native_OptimizeMaglevOnNextCall(f);
assertEquals(0, f(-2147483648));
assertEquals(3, f(-2127484783));
