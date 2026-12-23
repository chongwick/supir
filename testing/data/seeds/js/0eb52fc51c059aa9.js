Object.preventExtensions(new Int8Array(42));
assertThrows(function() {
  Object.seal(new Int8Array(42));
}, TypeError);

// No elements, so should succeed.
Object.freeze(new Int8Array(0));

var o = new Int8Array(42);
assertThrows(function() {
  Object.freeze(o);
  assertUnreable();
  }, TypeError);

// Freeze should still have managed to preventExtensions o.
assertFalse(Object.isExtensible(o));

assertThrows(function() {
    Object.defineProperty(new Int8Array(42), "1",
                          { writable: false, value: "1" });
    assertUnreable();
  });
