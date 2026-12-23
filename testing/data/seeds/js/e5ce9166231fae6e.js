var s = "baa";

assertEquals([["b"], ["a"], ["a"]], [...s.matchAll(/./g)]);

RegExp.prototype[Symbol.matchAll] = () => 42;
assertEquals(42, s.matchAll(/a./g));
