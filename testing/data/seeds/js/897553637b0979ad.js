var xyz = 42;

function f(x) {
  return x < x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(f(1), false);

__native_OptimizeMaglevOnNextCall(f);
assertEquals(f(1), false);
