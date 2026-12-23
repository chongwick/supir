let big = 10n ** 900n;
let expected = "1" + "0".repeat(900);
assertEquals(expected, big.toString());
