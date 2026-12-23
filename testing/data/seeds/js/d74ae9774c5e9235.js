function f() {
  var sum = 0;
  for (var i = 0; i < 100000; i++) {
    var t = arguments[0] + 2;
    var x = arguments[1] + 2;
    var y = t + x + 5;
    var z = y + 3;
    sum += z;
  }
  return sum;
}

for (var i = 0; i < 3; i++) {
  assertEquals(1700000, f(2, 3));
}
