function foo() {
  for (var i = 1; i < 10; i++) {
    var n = 1;
    for (var j = 1; j < 10; j++) {
      if (n == j) j = 0;
      foo = j % - n;
      n++;
    }
  }
}
foo();
