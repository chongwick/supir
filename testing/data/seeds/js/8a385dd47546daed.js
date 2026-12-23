a = new Int8Array(1);

function f(i) {
  return i in a;
};
__native_PrepareFunctionForOptimization(f);
assertTrue(f(0));
__native_OptimizeFunctionOnNextCall(f);
assertFalse(f(-1));
