assertEquals(0, __native_ToLength(NaN));

assertEquals(0, __native_ToLength(-Infinity));

assertEquals(0, __native_ToLength(0));

assertEquals(0, __native_ToLength(.5));

assertEquals(42, __native_ToLength(42.99999));

assertEquals(9007199254740991, __native_ToLength(9007199254740991));

assertEquals(9007199254740991, __native_ToLength(Infinity));

assertEquals(0, __native_ToLength(null));

assertEquals(1, __native_ToLength(true));

assertEquals(0, __native_ToLength(false));

assertEquals(0, __native_ToLength(undefined));

assertEquals(0, __native_ToLength("-1"));
assertEquals(123, __native_ToLength("123"));
assertEquals(0, __native_ToLength("random text"));

assertThrows(function() { __native_ToLength(Symbol.toPrimitive) }, TypeError);

var a = { toString: function() { return 54321 }};
assertEquals(54321, __native_ToLength(a));

var b = { valueOf: function() { return 42 }};
assertEquals(42, __native_ToLength(b));

var c = {
  toString: function() { return "x"},
  valueOf: function() { return 123 }
};
assertEquals(123, __native_ToLength(c));

var d = {
  [Symbol.toPrimitive]: function(hint) {
    assertEquals("number", hint);
    return 987654321;
  }
};
assertEquals(987654321, __native_ToLength(d));

var e = new Date(0);
assertEquals(0, __native_ToLength(e));
