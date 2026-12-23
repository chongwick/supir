function f(x) {
  return x % 3;
}

function testMod() {
  for (var i = 0; i < 40000; i++) {
    assertEquals(-1 / 0, 1 / f(-3));
  }
}

testMod();


// Check that an add where the stub code hits a failure in heap number
// allocation still works.

function g(x, y) {
  return x + y;
}

function testAdd() {
  var lhs = 17.42;
  var rhs = 42.17;
  for (var i = 0; i < 40000; i++) {
    assertEquals(59.59, g(lhs, rhs));
  }
}

testAdd();
