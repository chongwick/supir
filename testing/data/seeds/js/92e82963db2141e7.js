function f(x) { return x; }

var a;

// Call on global object.
a = f(8);
assertEquals(8, a);

// Call on a named property.
var b;
b = {x:f};
a = b.x(9);
assertEquals(9, a);

// Call on a keyed property.
c = "x";
a = b[c](10);
assertEquals(10, a);

// Call on a function expression
function g() { return f; }
a = g()(8);
assertEquals(8, a);
