function f() {}
var a = Array(2 ** 16 - 10);  // Elements in large-object-space.
f.bind(...a);
