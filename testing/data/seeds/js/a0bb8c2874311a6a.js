const re = /(x)(x)(x)(x)(x)(x)(x)(x)|/g;
assertEquals("".replace(re, () => 42), "42");
