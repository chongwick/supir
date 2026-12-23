function f(x) {
  var sum = 0;
  var count = 10;
  while (count > 0) {
    sum += x;
    count--;
    if (count == 5) {
      __native_OptimizeOsr();
    }
  }
  return sum;
}
__native_PrepareFunctionForOptimization(f);

assertEquals(50, f(5));
