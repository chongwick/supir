function f(i) {
  var x = 1;
  if (i) {} else { x = 2 }
  return x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(1, f(true));
assertEquals(2, f(false));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(1, f(true));
assertEquals(2, f(false));
