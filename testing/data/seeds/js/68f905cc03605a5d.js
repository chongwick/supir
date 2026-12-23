function array_push_pop(arr, x) {
  let v = arr.pop();
  arr.push(x);  // This doesn't require growing the array.
  return v + arr[5];
}

let arr = [0, 1, 2, 3, 4, 5];

__native_PrepareFunctionForOptimization(array_push_pop);
assertEquals(16, array_push_pop(arr, 11));

arr[5] = 5;
__native_OptimizeFunctionOnNextCall(array_push_pop);
assertEquals(16, array_push_pop(arr, 11));
assertOptimized(array_push_pop);
