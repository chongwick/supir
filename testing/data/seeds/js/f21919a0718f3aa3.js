(function() {
  function O(x) { this.x = x; }

  const a = new O(42);
  const b = new O(-8);
  assertTrue(__native_HaveSameMap(a, b));
  a.x = null;
  assertTrue(__native_HaveSameMap(a, b));
  b.x = null;
  assertTrue(__native_HaveSameMap(a, b));
})();

// Test that h->t field representation changes are done in-place.
(function() {
  function O(x) { this.x = x; }

  const a = new O(null);
  const b = new O("Hello");
  assertTrue(__native_HaveSameMap(a, b));
  a.x = 1;
  assertTrue(__native_HaveSameMap(a, b));
  b.x = 2;
  assertTrue(__native_HaveSameMap(a, b));
})();
