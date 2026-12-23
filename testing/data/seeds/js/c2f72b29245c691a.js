function test_div_no_deopt_minus_zero() {
  var zero_in_array = [0];
  assertTrue(0 === (Math.floor((zero_in_array[0] | 0) / -1) | 0));
}

__native_PrepareFunctionForOptimization(test_div_no_deopt_minus_zero);
test_div_no_deopt_minus_zero();
test_div_no_deopt_minus_zero();
__native_OptimizeFunctionOnNextCall(test_div_no_deopt_minus_zero);
test_div_no_deopt_minus_zero();
assertOptimized(test_div_no_deopt_minus_zero);
