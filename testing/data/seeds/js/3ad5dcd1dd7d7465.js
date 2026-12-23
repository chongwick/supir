function f(n) {
  return function () { return n; }
}

for (var i = 0; i < 10; i++) {
  var a = f(i);
  assertEquals(i, a());
}
