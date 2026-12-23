function div(g) {
  return (g/-1) ^ 1
}
__native_PrepareFunctionForOptimization(div);
var kMinInt = 1 << 31;
var expected_MinInt = div(kMinInt);
var expected_minus_zero = div(0);
__native_OptimizeFunctionOnNextCall(div);
assertEquals(expected_MinInt, div(kMinInt));
assertEquals(expected_minus_zero , div(0));

function mul(g) {
  return (g * -1) ^ 1
}

__native_PrepareFunctionForOptimization(mul);
expected_MinInt = mul(kMinInt);
expected_minus_zero = mul(0);
__native_OptimizeFunctionOnNextCall(mul);
assertEquals(expected_MinInt, mul(kMinInt));
assertOptimized(mul);
assertEquals(expected_minus_zero , mul(0));
assertOptimized(mul);
