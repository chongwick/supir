(function() {
  function f() {
    {
      function f() { return 42 }
    }
    function g() { return f }
    return g;
  }

  var g = f();
  var inner_f = g();
  assertEquals(42, inner_f());
})();

(function() {
  var y = 100;
  var z = (function y() { return y; });
  assertEquals(z, z());
})();
