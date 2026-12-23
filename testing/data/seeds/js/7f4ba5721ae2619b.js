var s = "baa";

assertEquals("bca", s.replace(/a/, "c"));

RegExp.prototype[Symbol.replace] = () => 42;
assertEquals(42, s.replace(/a./));
