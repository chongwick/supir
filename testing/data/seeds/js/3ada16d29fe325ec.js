assertEquals("1", __native_ToName(1));

assertEquals("0.5", __native_ToName(.5));

assertEquals("null", __native_ToName(null));

assertEquals("true", __native_ToName(true));

assertEquals("false", __native_ToName(false));

assertEquals("undefined", __native_ToName(undefined));

assertEquals("random text", __native_ToName("random text"));

assertEquals(Symbol.toPrimitive, __native_ToName(Symbol.toPrimitive));

var a = { toString: function() { return "xyz" }};
assertEquals("xyz", __native_ToName(a));

var b = { valueOf: function() { return 42 }};
assertEquals("[object Object]", __native_ToName(b));

var c = {
  toString: function() { return "x"},
  valueOf: function() { return 123 }
};
assertEquals("x", __native_ToName(c));

var d = {
  [Symbol.toPrimitive]: function(hint) { return hint }
};
assertEquals("string", __native_ToName(d));

var e = new Date(0);
assertEquals(e.toString(), __native_ToName(e));
