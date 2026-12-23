this.__proto__.foo = 42;

eval("assertEquals(undefined, foo); var foo = 87;");
assertEquals(87, foo);
