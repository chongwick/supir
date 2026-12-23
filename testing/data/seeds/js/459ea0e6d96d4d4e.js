(function NegativeIndexAndDictionaryElements() {
  function f(o, idx) {
    return o[idx];
  }

  f({}, 0);
  f({}, 0);  // Make the IC megamorphic/generic.

  var o = {};
  o[1000000] = "dictionary";
  var c = -21;
  o[c] = "foo";
  assertEquals("foo", f(o, c));
})();
