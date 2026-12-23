function generic_key(arr, i, j) {
  arr[i] = 45;
  return arr[j];
}

let arr = new Int32Array(42);

__native_PrepareFunctionForOptimization(generic_key);
assertEquals(undefined, generic_key(arr, -123456, -45896));
__native_OptimizeFunctionOnNextCall(generic_key);
assertEquals(undefined, generic_key(arr, -123456, -45896));
assertOptimized(generic_key);
