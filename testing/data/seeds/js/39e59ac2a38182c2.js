__native_NeverOptimizeFunction(sum3);
function sum3(a, b, c) {
  return a + b + c;
}

function under_apply(a, b) {
  return sum3(a, b);
}

__native_PrepareFunctionForOptimization(under_apply);
assertEquals(NaN, under_apply(2.35, 5));

__native_OptimizeFunctionOnNextCall(under_apply);
assertEquals(NaN, under_apply(2.35, 5));
assertOptimized(under_apply);

function over_apply(a, b) {
  return sum3(a, b, a, b);
}

__native_PrepareFunctionForOptimization(over_apply);
assertEquals(9.7, over_apply(2.35, 5));

__native_OptimizeFunctionOnNextCall(over_apply);
assertEquals(9.7, over_apply(2.35, 5));
assertOptimized(over_apply);
