function f(a, i) {
  return a[i] + 0.5;
};
__native_PrepareFunctionForOptimization(f);
Array.prototype = [1.5, 1.5, 1.5];
var arr = [0.0,,];
assertEquals(0.5, f(arr, 0));
assertEquals(0.5, f(arr, 0));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(0.5, f(arr, 0));
assertEquals(NaN, f(arr, 1));
