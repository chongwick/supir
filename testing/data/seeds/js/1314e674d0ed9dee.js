function f(array) {
  return array.length >>> 0;
};
__native_PrepareFunctionForOptimization(f);
var a = new Array();
a[4000000000] = "A";

assertEquals(4000000001, f(a));
assertEquals(4000000001, f(a));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(4000000001, f(a));
