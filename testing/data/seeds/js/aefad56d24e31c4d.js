function f() {
  var sum = 0;
  for (var m = 99; m < 100; m++) {
    for (var i = 5; i < 6; i++) {
      for (var j = 0; j < 1000; j++) {
        var x = i + 2;
        var y = x + 5;
        var z = y + 3;
        sum += z;
        if (j == 998) __native_OptimizeOsr();
      }
      if (true) break;
    }
    if (true) break;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(15000, f());
assertEquals(15000, f());
assertEquals(15000, f());
