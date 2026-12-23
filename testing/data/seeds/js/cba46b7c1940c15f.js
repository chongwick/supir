function array_length(arr) {
  return arr.length;
}

__native_PrepareFunctionForOptimization(array_length);
assertEquals(3, array_length([1, 2, 3]));
assertEquals(undefined, array_length(3.45));
__native_OptimizeFunctionOnNextCall(array_length);
assertEquals(3, array_length([1, 2, 3]));
assertEquals(undefined, array_length(3.45));
assertEquals(undefined, array_length(1));
assertOptimized(array_length);
