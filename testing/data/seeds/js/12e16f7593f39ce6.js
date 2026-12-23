function f(a, b, c) {
  return a + b + c;
}

let short_arr = [11, 27];
function f_spread_plus_args(short_arr, x) {
  return f(...short_arr, x);
}

__native_PrepareFunctionForOptimization(f_spread_plus_args);
assertEquals(41, f_spread_plus_args(short_arr, 3));
__native_OptimizeFunctionOnNextCall(f_spread_plus_args);
assertEquals(41, f_spread_plus_args(short_arr, 3));
assertOptimized(f_spread_plus_args);
