function f1(a2) {
    const v6 = ("string").codePointAt(1196);
  (a2 || v6)?.c;
  return a2;
}
__native_PrepareFunctionForOptimization(f1);
assertEquals(0, f1(0));
__native_OptimizeFunctionOnNextCall(f1);
assertEquals(0, f1(0));
