function f() {
  var sum = 0;
  for (var i = 0; i < 1000; i++) {
    var x = i + 2;
    var y = x + 5;
    var z = y + 3;
    sum += z;
    if (i == 11) __native_OptimizeOsr();
  }
  return sum;
}


for (var i = 0; i < 2; i++) {
  __native_PrepareFunctionForOptimization(f);
  assertEquals(509500, f());
}
