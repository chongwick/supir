var s = "baa";

assertEquals(["b", "", ""], s.split(/a/));

RegExp.prototype[Symbol.split] = () => 42;
assertEquals(42, s.split(/a./));
