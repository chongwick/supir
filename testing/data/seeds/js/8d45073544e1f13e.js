function testJSONToString() {
  assertEquals('[object JSON]', "" + JSON);
  assertEquals("JSON", JSON[Symbol.toStringTag]);
  var desc = Object.getOwnPropertyDescriptor(JSON, Symbol.toStringTag);
  assertTrue(desc.configurable);
  assertFalse(desc.writable);
  assertEquals("JSON", desc.value);
  delete JSON[Symbol.toStringTag];
  assertEquals('[object Object]', "" + JSON);
}
testJSONToString();
