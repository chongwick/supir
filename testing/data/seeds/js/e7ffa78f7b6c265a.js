function bar(goal) {
  var count = 0;
  var sum = 11;
  var i = 35;
  __native_PrepareFunctionForOptimization(bar);
  while (i-- > 33) {
    if (count++ == goal) __native_OptimizeOsr();
    sum = sum + i;
  }
  __native_PrepareFunctionForOptimization(bar);
  while (i-- > 31) {
    if (count++ == goal) __native_OptimizeOsr();
    j = 9;
    __native_PrepareFunctionForOptimization(bar);
    while (j-- > 7) {
      if (count++ == goal) __native_OptimizeOsr();
      sum = sum + j * 3;
    }
    __native_PrepareFunctionForOptimization(bar);
    while (j-- > 5) {
      if (count++ == goal) __native_OptimizeOsr();
      sum = sum + j * 5;
    }
  }
  while (i-- > 29) {
    __native_PrepareFunctionForOptimization(bar);
    if (count++ == goal) __native_OptimizeOsr();
    while (j-- > 3) {
      var k = 10;
      __native_PrepareFunctionForOptimization(bar);
      if (count++ == goal) __native_OptimizeOsr();
      while (k-- > 8) {
        __native_PrepareFunctionForOptimization(bar);
        if (count++ == goal) __native_OptimizeOsr();
        sum = sum + k * 11;
      }
    }
    while (j-- > 1) {
      __native_PrepareFunctionForOptimization(bar);
      if (count++ == goal) __native_OptimizeOsr();
      while (k-- > 6) {
        __native_PrepareFunctionForOptimization(bar);
        if (count++ == goal) __native_OptimizeOsr();
        sum = sum + j * 13;
      }
    }
  }
  return sum;
}
__native_PrepareFunctionForOptimization(bar);

for (var i = 0; i < 13; i++) {
  __native_DeoptimizeFunction(bar);
  assertEquals(348, bar(i));
}
