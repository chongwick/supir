function f() {
  var sum = 0;
  for (var i = 0; i < 10000; i++) {
    if (i == 100) __native_OptimizeOsr();
    var x = i + 2;
    var y = x + 5;
    var z = y + 3;
    sum += z;
  }

  assertEquals(50095000, sum);
}
__native_PrepareFunctionForOptimization(f);
f();
