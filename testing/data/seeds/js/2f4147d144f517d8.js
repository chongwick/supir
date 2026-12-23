var string = createExternalizableString(((a, b) => {
  return a + b;
})('foo', 'bar'));

// Now externalize it.
externalizeString(string);

// Then internalize it by using it as a keyed property name
// to turn it a thin string.
var obj = {};
obj[string];

// Perform a string concatination.
assertEquals('"' + string + '"', '"foobar"');
