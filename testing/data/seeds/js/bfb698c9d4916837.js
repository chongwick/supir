(function() {
  function f() {
    return new Array();
  }
  var a = f();
  a[0] = 0.5;
  var b = f();
  b[2] = 0.5;
  assertEquals(undefined, b[0]);
})();
