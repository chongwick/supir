function f1(a, i) {
  return a[i] + 0.5;
}
var arr = [0.0,,2.5];
__native_PrepareFunctionForOptimization(f1);
assertEquals(0.5, f1(arr, 0));
assertEquals(0.5, f1(arr, 0));
__native_OptimizeFunctionOnNextCall(f1);
assertEquals(0.5, f1(arr, 0));
Array.prototype.__proto__ = new Object();
Array.prototype.__proto__[1] = 1.5;
assertEquals(2, f1(arr, 1));
