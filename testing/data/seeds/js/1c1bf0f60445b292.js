function load_hole(arr, idx) {
  return arr[idx];
}
let holey_arr = [ {}, 3.41, /* hole */, 4.55 ];

__native_PrepareFunctionForOptimization(load_hole);
assertEquals(undefined, load_hole(holey_arr, 2));
__native_OptimizeFunctionOnNextCall(load_hole);
assertEquals(undefined, load_hole(holey_arr, 2));
assertOptimized(load_hole);
