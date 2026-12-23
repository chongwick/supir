var o = {};
var p = { x: 42 };
o.__proto__ = p;

function f() {
  with (o) {
    x = 123;
  }
}
f();

assertEquals(42, p.x);
assertEquals(123, o.x);
