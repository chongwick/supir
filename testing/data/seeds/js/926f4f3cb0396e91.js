const arr = new Int32Array(10);
arr[4] = 42;

function load_arr_double_index(x) {
  let index = x + 1.5;
  return arr[index];
}

__native_PrepareFunctionForOptimization(load_arr_double_index);
assertEquals(42, load_arr_double_index(2.5));
__native_OptimizeFunctionOnNextCall(load_arr_double_index);
assertEquals(42, load_arr_double_index(2.5));
assertOptimized(load_arr_double_index);

// Should deopt for negative indices.
assertEquals(undefined, load_arr_double_index(-2.5));
assertUnoptimized(load_arr_double_index);
