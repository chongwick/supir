function testLiteral(size) {

  // Build object-literal string.
  var literal = "var o = { ";

  for (var i = 0; i < size; i++) {
    if (i > 0) literal += ",";
    literal += ("a" + i + ":" + i);
  }
  literal += "}";

  // Create the object literal.
  eval(literal);

  // Force normalization of the properties.
  delete o["a" + (size - 1)];

  // Perform GC.
  gc();

  // Check that the properties have the expected values.
  for (var i = 0; i < size - 1; i++) {
    assertEquals(i, o["a"+i]);
  }
}

// The sizes to test.
var sizes = [0, 1, 2, 100, 200, 400, 1000];

// Run the test.
for (var i = 0; i < sizes.length; i++) {
  testLiteral(sizes[i]);
}
