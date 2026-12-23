function EnsureDictionaryMode(obj) {
  obj.foo = 0;
  obj.bar = 0;
  // Delete the second-to-last property first to force normalization.
  delete obj.foo;
  delete obj.bar;
  assertFalse(__native_HasFastProperties(obj));
}

var o = Object.seal([]);
assertTrue(__native_HasFastProperties(o));
assertTrue(Object.isSealed(o));
assertFalse(Object.isFrozen(o));

var o = [];
EnsureDictionaryMode(o);
Object.seal(o);
__native_DebugPrint(o);
assertFalse(__native_HasFastProperties(o));
assertTrue(Object.isSealed(o));
assertFalse(Object.isFrozen(o));
