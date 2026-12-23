function f() {
  for (var k = 0; k < 2; k++) {
    for (var j = 0; j < 3; j++) {
      var sum = 0;
      for (var i = 0; i < 1000; i++) {
        if (i == 100) __native_OptimizeOsr();
        var x = i + 2;
        var y = x + 5;
        var z = y + 3;
        sum += z;
      }
      assertEquals(509500, sum);
      __native_PrepareFunctionForOptimization(f);
    }
    assertEquals(509500, sum);
  }

  assertEquals(509500, sum);
}
__native_PrepareFunctionForOptimization(f);
f();
