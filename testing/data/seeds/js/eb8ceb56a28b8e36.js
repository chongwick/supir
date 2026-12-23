function f() {
  var x = 0;
  for (var i = 0; i < 10; i++) {
    x = (2 % x) | 0;
    if (i === 5) __native_OptimizeOsr();
  }
  return x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(0, f());
