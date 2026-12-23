var xyz = 42;

function f(x) {
  if (x) return 1;
  return xyz;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(1, f(true));
assertEquals(42, f(false));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(1, f(true));
assertEquals(42, f(false));
