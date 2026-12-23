assertEquals(1, __native_ToNumber(1));

assertEquals(.5, __native_ToNumber(.5));

assertEquals(0, __native_ToNumber(null));

assertEquals(1, __native_ToNumber(true));

assertEquals(0, __native_ToNumber(false));

assertEquals(NaN, __native_ToNumber(undefined));

assertEquals(-1, __native_ToNumber("-1"));
assertEquals(123, __native_ToNumber("123"));
assertEquals(NaN, __native_ToNumber("random text"));

assertThrows(function() { __native_ToNumber(Symbol.toPrimitive) }, TypeError);

var a = { toString: function() { return 54321 }};
assertEquals(54321, __native_ToNumber(a));

var b = { valueOf: function() { return 42 }};
assertEquals(42, __native_ToNumber(b));

var c = {
  toString: function() { return "x"},
  valueOf: function() { return 123 }
};
assertEquals(123, __native_ToNumber(c));

var d = {
  [Symbol.toPrimitive]: function(hint) {
    assertEquals("number", hint);
    return 987654321;
  }
};
assertEquals(987654321, __native_ToNumber(d));

var e = new Date(0);
assertEquals(0, __native_ToNumber(e));
