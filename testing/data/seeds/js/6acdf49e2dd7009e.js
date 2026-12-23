let a = [,,,,,,,,,,,,,,,,,,,,,,,11,12,13,14,15,16,17,18,19];
__native_NormalizeElements(a);
let b = a.slice(19);
assertEquals(11, b[4]);
