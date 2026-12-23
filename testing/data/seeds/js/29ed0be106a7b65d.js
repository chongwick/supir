eval("function two() { /* xxxxxxx */ three(); }");

function one() {
  two();
}

function three() {
  throw new Error("urg");
}

try {
 one();
} catch (e) {
  var stack = e.stack.toString();
  var p3 = stack.indexOf("at three");
  var p2 = stack.indexOf("at two");
  var p1 = stack.indexOf("at one");
  assertTrue(p3 != -1);
  assertTrue(p2 != -1);
  assertTrue(p1 != -1);
  assertTrue(p3 < p2);
  assertTrue(p2 < p1);
}
