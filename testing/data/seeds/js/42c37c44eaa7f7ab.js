var o = Object.create([]);

// Check that writing the length property of the non-array object
// works as expected.
var value = "asdf";
o.length = value;
assertEquals(value, o.length);
