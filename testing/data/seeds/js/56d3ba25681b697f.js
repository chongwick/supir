let s = new Set([1, 2, 3]);
let it = s.values();
s.delete(2);
assertDoesNotThrow(() => Math.sumPrecise(it));
assertEquals(Math.sumPrecise(s.values()), 4);
