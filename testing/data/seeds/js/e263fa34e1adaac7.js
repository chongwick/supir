function f(x) {
  var a = [1, 2];
  a[x];
  return a[0 - x];
};
__native_PrepareFunctionForOptimization(f);
f(0);
f(0);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(undefined, f(1));
