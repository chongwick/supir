function f(i, j) {
  var x = 1;
  var y = 2;
  if (i) {
    x = y;
    if (j) {
      x = 3
    }
  }
  return x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(1, f(false, true));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(1, f(false, false));
assertEquals(2, f(true, false));
assertEquals(3, f(true, true));
