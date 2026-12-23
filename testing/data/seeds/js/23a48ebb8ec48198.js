function f1(a, i) {
  return a[i]
}

var a1 = [,,,,,,,,,,,,,,,,,,0.5];
__native_PrepareFunctionForOptimization(f1);
assertEquals(undefined, f1(a1, 1));
assertEquals(undefined, f1(a1, 1));
__native_OptimizeFunctionOnNextCall(f1);
assertEquals(undefined, f1(a1, 1));
assertEquals(undefined, f1(a1, 1));

function f2(a, i) {
  return a[i] + 0.5;
}
var a2_b = [0.0,,];
__native_PrepareFunctionForOptimization(f2);
assertEquals(0.5, f2(a2_b, 0));
assertEquals(0.5, f2(a2_b, 0));
__native_OptimizeFunctionOnNextCall(f2);
assertEquals(0.5, f2(a2_b, 0));
assertEquals(NaN, f2(a2_b, 1));
a2_b.__proto__ = [1.5,1.5,1.5];
assertEquals(2, f2(a2_b, 1));
assertEquals(0.5, f2(a2_b, 0));
