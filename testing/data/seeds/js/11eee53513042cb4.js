var o = {};
o.__proto__ = String.prototype.split;

function f() {
  with (o) {
    length = 23;
    length = 24;
    assertEquals(2, length);
  }
  assertEquals(2, o.length);
}
f();
