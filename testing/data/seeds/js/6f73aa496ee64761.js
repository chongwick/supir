function foo(a, v) {
  a[0] = v;
  return a;
}

for (var i = 0; i < 3; ++i) {
  var a = Array();
  a = foo(a, 1.5);
  assertEquals(a[0], 1.5);
  a = foo(a, 2);
  assertEquals(a[0], 2);
}
