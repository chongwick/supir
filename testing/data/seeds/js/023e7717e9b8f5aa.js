function f(x) {
  var y = 0;
  for (var i = 0; i < x; i++) {
    y = 1;
  }
  return y;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(1, f(true));
assertEquals(0, f(false));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(1, f(true));
assertEquals(0, f(false));
