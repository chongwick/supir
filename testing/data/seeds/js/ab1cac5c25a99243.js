function f(str) {
  return str.startsWith();
}

__native_PrepareFunctionForOptimization(f);
assertEquals(f('undefined'), true);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(f('undefined'), true);
