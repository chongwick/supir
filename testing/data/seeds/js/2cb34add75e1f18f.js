function f(x) {
  var sum = 0;
  var outer = 10;
  while (outer > 0) {
    var inner = 10;
    while (inner > 0) {
      sum += x;
      inner--;
      if (inner == 5) {
        __native_OptimizeOsr();
      }
    }
    outer--;
    __native_PrepareFunctionForOptimization(f);
  }
  return sum;
}
__native_PrepareFunctionForOptimization(f);

assertEquals(500, f(5));
