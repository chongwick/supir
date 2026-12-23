function load_smi_arr(arr, idx) {
  return arr[1] + arr[idx];
}

let smi_arr = [1, 2, 3, 4, {}];
__native_PrepareFunctionForOptimization(load_smi_arr);
assertEquals(6, load_smi_arr(smi_arr, 3));
assertEquals(6, load_smi_arr(smi_arr, 3));
__native_OptimizeFunctionOnNextCall(load_smi_arr);
assertEquals(6, load_smi_arr(smi_arr, 3));
assertOptimized(load_smi_arr);

// String indices currently work without requiring deopt.
assertEquals(5, load_smi_arr(smi_arr, '2'));
assertOptimized(load_smi_arr);
