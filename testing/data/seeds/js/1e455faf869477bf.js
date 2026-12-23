assertEquals("1", __native_ToString(1));

assertEquals("0.5", __native_ToString(.5));

assertEquals("null", __native_ToString(null));

assertEquals("true", __native_ToString(true));

assertEquals("false", __native_ToString(false));

assertEquals("undefined", __native_ToString(undefined));

assertEquals("random text", __native_ToString("random text"));

assertThrows(function() { __native_ToString(Symbol.toPrimitive) }, TypeError);

var a = { toString: function() { return "xyz" }};
assertEquals("xyz", __native_ToString(a));

var b = { valueOf: function() { return 42 }};
assertEquals("[object Object]", __native_ToString(b));

var c = {
  toString: function() { return "x"},
  valueOf: function() { return 123 }
};
assertEquals("x", __native_ToString(c));

var d = {
  [Symbol.toPrimitive]: function(hint) { return hint }
};
assertEquals("string", __native_ToString(d));

var e = new Date(0);
assertEquals(e.toString(), __native_ToString(e));
