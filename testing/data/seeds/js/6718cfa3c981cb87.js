function f(a, i, v) {
  a[i] = v;
}

f("make it generic", 0, 0);

var a = new Array(3);
// Fast properties.
f(a, "length", 2);
assertEquals(2, a.length);

// Dictionary properties.
__native_OptimizeObjectForAddingMultipleProperties(a, 1);
f(a, "length", 1);
assertEquals(1, a.length);
