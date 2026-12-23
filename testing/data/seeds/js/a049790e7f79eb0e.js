var foo = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
assertEquals(39, foo.length);

for (var i = 0; i < 12; i++) {
  foo = foo + foo;
}

foo = __native_FlattenString(foo);

var moving_string = "b" + "c";

var bar = foo.replace(/a/g, moving_string);

// 39 * 2^12 * 2
assertEquals(319488, bar.length);
