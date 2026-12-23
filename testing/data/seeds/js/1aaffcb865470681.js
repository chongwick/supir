var global = this;

function f0(x) {
  assertTrue(this === global);
  return x;
}

function g0(x, y) {
  return f0(x == y);
}

assertTrue(g0(0, 0));
assertFalse(g0(0, 1));


var o = {};
o.f1 = f1;
function f1(x) {
  assertTrue(this === o);
  return x;
}

function g1(x, y) {
  return o.f1(x == y);
}

assertTrue(g1(0, 0));
assertFalse(g1(0, 1));
