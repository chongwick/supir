function f(s) {
  let v = s + "";
  return !!v;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(true, f("ab"));
assertEquals(false, f(""));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(true, f("ab"));
assertEquals(false, f(""));
assertOptimized(f);
