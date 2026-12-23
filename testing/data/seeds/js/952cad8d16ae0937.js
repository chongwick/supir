var foo = function() { 0; /* foo function */ };
var bar = function() { 1; /* bar function */ };
var baz = function() { 2; /* baz function */ };

var test = foo.test = bar.test = baz;

assertEquals(baz, test);
assertEquals(baz, foo.test);
assertEquals(baz, bar.test);
