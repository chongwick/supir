let one = { valueOf() { Array.prototype[1] = 1; } };
let ar = new Uint8ClampedArray([one,,]);
assertEquals(ar.length, 2);
assertEquals(ar[0], 0);
assertEquals(ar[1], 0);
