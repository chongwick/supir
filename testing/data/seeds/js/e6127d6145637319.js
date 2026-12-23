function f(x, b, c) {
  var outer = 10;
  var a = 1;
  while (outer > 0) {
    a = a + 5;
    assertEquals(b + 1, c);
    outer--;
    if (outer === 5) {
      __native_OptimizeOsr();
    }
  }
  return a + 4;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(55, f(5, "122", "1221"));
