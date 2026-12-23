function f(y) {
  var x = 0;

  foo: {
    x++;
    bar: {
       if (y == 0) break bar; else break foo;
    }
    x++;
  }
  return x;
}

assertEquals(2, f(0));
assertEquals(1, f(1));
