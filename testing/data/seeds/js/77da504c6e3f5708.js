function load_holey_fixed_double(arr, idx) {
  return arr[idx];
}
let holey_double_arr = [2.58,3.41,,4.55];

__native_PrepareFunctionForOptimization(load_holey_fixed_double);
assertEquals(3.41, load_holey_fixed_double(holey_double_arr, 1));
__native_OptimizeFunctionOnNextCall(load_holey_fixed_double);
assertEquals(3.41, load_holey_fixed_double(holey_double_arr, 1));
assertOptimized(load_holey_fixed_double);
// Loading a hole returns undefined without deoptimizing: the load is unchecked
// and the hole is tagged to undefined on the way out.
assertEquals(undefined, load_holey_fixed_double(holey_double_arr, 2));
assertOptimized(load_holey_fixed_double);
assertEquals(3.41, load_holey_fixed_double(holey_double_arr, 1));
assertOptimized(load_holey_fixed_double);
