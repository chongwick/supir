(function testNaNs() {
  const holeNaN = __native_GetHoleNaN();
  assertTrue(Number.isNaN(holeNaN));

  let dataView = new DataView(new ArrayBuffer(8));
  dataView.setUint32(0, __native_GetHoleNaNUpper(), true);
  dataView.setUint32(4, __native_GetHoleNaNLower(), true);
  let holeNaNViaDataView = dataView.getFloat64(0, true);
  assertTrue(Number.isNaN(holeNaNViaDataView));

  const undefinedNaN = __native_GetUndefinedNaN();
  assertTrue(Number.isNaN(undefinedNaN) || undefinedNaN === undefined);
})();

(function testStrings() {
  const consString = __native_ConstructConsString("Concatenated", "String");
  assertEquals("ConcatenatedString", consString);
  assertEquals(undefined, __native_ConstructConsString("a")); // Too few arguments.
  assertEquals(undefined, __native_ConstructConsString("a", 1)); // Wrongly typed argument.
  assertEquals(undefined, __native_ConstructConsString("a", "b")); // Too short.

  const slicedString = __native_ConstructSlicedString("StringLargeEnoughForSlicing", 6);
  assertEquals("LargeEnoughForSlicing", slicedString);
  assertEquals(undefined, __native_ConstructSlicedString("abcd", 2));
  assertEquals(undefined, __native_ConstructSlicedString("LargeStringButShortSlice", 19));
  assertEquals(undefined, __native_ConstructSlicedString("LargeStringButFullSlice", 0));
  assertEquals(undefined, __native_ConstructSlicedString("abcd"));
  assertEquals(undefined, __native_ConstructSlicedString("abcd", "ef"));

  const internalizedString = __native_ConstructInternalizedString("internalized")
  assertEquals("internalized", internalizedString);
  assertTrue(__native_IsInternalizedString(internalizedString));
  assertEquals(undefined, __native_ConstructInternalizedString());
  assertEquals(undefined, __native_ConstructInternalizedString(1));
  const internalized2Byte = __native_ConstructInternalizedString("2 byte string µ");
  assertEquals("2 byte string µ", internalized2Byte);
  assertTrue(__native_IsInternalizedString(internalized2Byte));

  const thinString = __native_ConstructThinString("StringLargeEnoguhForConsString");
  assertEquals("StringLargeEnoguhForConsString", thinString);
  assertEquals(undefined, __native_ConstructThinString());
  assertEquals(undefined, __native_ConstructThinString(1));
  assertEquals(undefined, __native_ConstructThinString("short"));
})();
