function ca() {
  return [];
}
__native_PrepareFunctionForOptimization(ca);

function f1(a2, a3 = true) {
  // Might be an Array or an ArrayIterator
  const v4 = a2();
  v4.length = 1;
  v4[0] = 0;
  return v4;
}
__native_PrepareFunctionForOptimization(f1);

function f5() {
  const arrayIterator = f1(ca).keys();
  arrayIterator[0] = 0;
  function f10() {
    // The bug happens after this gets inlined
    return arrayIterator;
  }
  __native_PrepareFunctionForOptimization(f10);
  f1(f10);
}
__native_PrepareFunctionForOptimization(f5);

// Both calls below are needed.
f5();
f5();
__native_OptimizeFunctionOnNextCall(f5);
f5();
