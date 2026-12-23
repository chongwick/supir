(function TestHasInstance() {
  var a = Array();
  assertTrue(Array[Symbol.hasInstance](a));
  assertFalse(Function.prototype[Symbol.hasInstance].call());
})();
