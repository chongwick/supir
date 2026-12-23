var g = (function f(x) {
    if (x == 1) return 42; else return f(1);
  })(0);
assertEquals(42, g);
