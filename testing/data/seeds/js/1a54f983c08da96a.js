var idx = 10000000;

// Create a JSObject with NumberDictionary as a backing store for elements.
var obj = { };
for (var i = 0; i < 100000; i += 100) { obj[i] = "obj" + i; }

// Set value using numeric index.
obj[idx] = "obj" + idx;

// Make a string from index.
var str = "" + idx;

// Force hash computation for the string representation of index.
for (var i = 0; i < 10; i++) { ({})[str]; }

// Try getting value back using string and number representations of
// the same index.
assertEquals(obj[str], obj[idx])
