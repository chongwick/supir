const a = [0.5];
a.push(undefined, undefined);
assertEquals(undefined, a[1]);
assertEquals(undefined, a[2]);
