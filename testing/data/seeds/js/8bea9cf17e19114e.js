var g = this;
var x = new Object();
x.e = function() { return this; };
try {
  throw x.e;
} catch (e) {
  assertTrue(e() === g);
}
try {
  throw x.e;
} catch (e) {
  with(x) { assertTrue(e() === x); }
}
with(x) {
  try { throw e; } catch (e) { assertTrue(e() === g); }
}
var e = 0;
try {
  throw x.e;
} catch (e) {
  var e = 7;
}
assertEquals(0, e);
