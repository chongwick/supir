function f(i) {
  var x = 1;
  if (i) { x = 2 }
  return x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(2, f(true));
assertEquals(1, f(false));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(2, f(true));
assertEquals(1, f(false));
