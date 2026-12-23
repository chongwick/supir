var size = 1024;

function dont_inline() { return "A"; }
__native_NeverOptimizeFunction(dont_inline);

function dont_inline2() { return "\u1234"; }
__native_NeverOptimizeFunction(dont_inline2);

function test() {
  var str = "";

  // Build an ascii cons string.
  for (var i = 0; i < size; i++) {
      str += String.fromCharCode(i & 0x7f);
  }
  assertTrue(isOneByteString(str));

  var realTwoByteExternalString =
      createExternalizableString('\u1234\u1234\u1234\u1234' + dont_inline2());
  externalizeString(realTwoByteExternalString);
  assertFalse(isOneByteString(realTwoByteExternalString));

  assertFalse(isOneByteString(["a", realTwoByteExternalString].join("")));

  // Appending a real two-byte string should produce a two-byte cons.
  var str2 = str + realTwoByteExternalString;
  assertFalse(isOneByteString(str2));

  // Force flattening of the string.
  old_length = str2.length - realTwoByteExternalString.length;
  for (var i = 0; i < old_length; i++) {
    assertEquals(String.fromCharCode(i & 0x7f), str2[i]);
  }
  for (var i = old_length; i < str.length; i++) {
    assertEquals("\u1234", str2[i]);
  }

  // Flattened string should still be two-byte.
  assertFalse(isOneByteString(str2));
}

// Run the test many times to ensure IC-s don't break things.
for (var i = 0; i < 10; i++) {
  test();
}

// Clean up string to make Valgrind happy.
gc();
gc();
