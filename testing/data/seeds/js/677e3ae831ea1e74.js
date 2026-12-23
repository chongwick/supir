var s = "baa";

assertEquals(1, s.search(/a/));

RegExp.prototype[Symbol.search] = () => 42;
assertEquals(42, s.search(/a/));
