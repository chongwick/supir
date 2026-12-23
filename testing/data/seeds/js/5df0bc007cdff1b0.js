function load_double_arr(arr, idx) {
  return arr[2] + arr[idx];
}
let double_arr = [1.552, 2.425, 3.526, 4.596, 5.986, 6.321];
__native_PrepareFunctionForOptimization(load_double_arr);
assertEquals(8.122, load_double_arr(double_arr, 3));
assertEquals(8.122, load_double_arr(double_arr, 3));
__native_OptimizeFunctionOnNextCall(load_double_arr);
assertEquals(8.122, load_double_arr(double_arr, 3));
assertOptimized(load_double_arr);

// String indices currently work without requiring deopt.
assertEquals(5.951, load_double_arr(double_arr, '1'));
assertOptimized(load_double_arr);
