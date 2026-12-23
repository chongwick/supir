function f(a) {
  while(true) {
    if(5 < ++a) return a;
  }
}

__native_PrepareFunctionForOptimization(f);
assertEquals(f(0), 6);

__native_OptimizeMaglevOnNextCall(f);
assertEquals(f(0), 6);
