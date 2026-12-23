const x = 2n ** (2n ** 22n);
assertEquals(1n, x - (x - 1n));
