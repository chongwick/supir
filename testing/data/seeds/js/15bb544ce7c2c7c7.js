function f() {
  var sum = 0;
  for (var i = 0; i < 10; i++) {
    __native_PrepareFunctionForOptimization(f);
    for (var j = 0; j < 10; j++) {
      var x = i + 2;
      var y = x + 5;
      var z = y + 3;
      sum += z;
      if (j == 5) __native_OptimizeOsr();
    }
  }
  return sum;
}
__native_PrepareFunctionForOptimization(f);


assertEquals(1450, f());
assertEquals(1450, f());
assertEquals(1450, f());
