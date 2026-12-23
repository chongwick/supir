function store_arr(obj_arr, double_arr) {
  obj_arr[0] = 42; // FixedArray, no write barrier
  obj_arr[1] = double_arr; // FixedArray, with write barrier
  double_arr[1] = 42.25; // DoubleFixedArray
}

let obj_arr = [0, {}, 2];
let double_arr = [1.56, 2.68, 3.51];

__native_PrepareFunctionForOptimization(store_arr);
store_arr(obj_arr, double_arr);
assertEquals([42, double_arr, 2], obj_arr);
assertEquals([1.56, 42.25, 3.51], double_arr);

// Resetting {obj_arr} and {double_arr}
obj_arr = [0, {}, 2];
double_arr = [1.56, 2.68, 3.51];

__native_OptimizeFunctionOnNextCall(store_arr);
store_arr(obj_arr, double_arr);
assertEquals([42, double_arr, 2], obj_arr);
assertEquals([1.56, 42.25, 3.51], double_arr);
assertOptimized(store_arr);
