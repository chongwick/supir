(function () {
  var x = { get_this: function() { return this; } };
  assertTrue(x === x.get_this());
  with (x) assertTrue(x === get_this());
})();


assertTrue({ f: function() {
  function g() { return this; };
  return eval("g")();
} }.f() == this);


assertTrue({ f: function() {
  function g() { return this; };
  return eval("g()");
} }.f() == this);
