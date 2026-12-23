function f() {
  var a, b;
  [ a, b ] = [1, 2];
  assertEquals(1, a);
  assertEquals(2, b);
}

f();
