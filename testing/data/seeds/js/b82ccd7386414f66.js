var a = new Int32Array(10);
function f(a) { a["-1"] = 15; }
for (var i = 0; i < 3; i++) {
  f(a);
}
assertEquals(undefined, a[-1]);
