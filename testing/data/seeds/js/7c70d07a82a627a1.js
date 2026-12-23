function destruct_arr() {
  [a, b] = [4, 9];
  return a + b;
}

__native_PrepareFunctionForOptimization(destruct_arr);
assertEquals(13, destruct_arr());
__native_OptimizeFunctionOnNextCall(destruct_arr);
assertEquals(13, destruct_arr());
assertOptimized(destruct_arr);
