function testMathToString() {
  assertEquals('[object Math]', "" + Math);
  assertEquals("Math", Math[Symbol.toStringTag]);
  var desc = Object.getOwnPropertyDescriptor(Math, Symbol.toStringTag);
  assertTrue(desc.configurable);
  assertFalse(desc.writable);
  assertEquals("Math", desc.value);
  delete Math[Symbol.toStringTag];
  assertEquals('[object Object]', "" + Math);
}
testMathToString();
