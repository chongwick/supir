function f1() {
  var sum = 0;
  for (var i = 0; i < 1000; i++) {
    sum += arguments[0] + arguments[1] + arguments[2] + arguments[3];
    if (i == 18) __native_OptimizeOsr();
  }
  return sum;
}

__native_PrepareFunctionForOptimization(f1);
let result = f1(1, 1, 2, 3);
assertEquals(7000, result);
