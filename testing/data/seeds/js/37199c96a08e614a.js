function f(i) {
  var x = 1;
  if (i) {
    if (i) { x = 3 } else {}
  } else { x = 2 }
  return x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(3, f(true));
assertEquals(2, f(false));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(3, f(true));
assertEquals(2, f(false));
