function f() {
  var obj = Object.freeze({});
  __native__CreateDataProperty(obj, "foo", "bar");
}

// Should not crash
assertThrows(f, TypeError);
assertThrows(f, TypeError);
