var s = "baa";

assertEquals(["aa"], s.match(/a./));

RegExp.prototype[Symbol.match] = () => 42;
assertEquals(42, s.match(/a./));
