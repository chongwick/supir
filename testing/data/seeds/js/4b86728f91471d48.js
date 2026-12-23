let s = new Set([1, 2, 3]);
let it = s.values();
s.delete(2);
s.delete(3);
let o = {};
s.add(o);
s.delete(o);
assertDoesNotThrow(() => Math.sumPrecise(it));
assertEquals(Math.sumPrecise(s.values()), 1);
