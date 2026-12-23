var st = "\u0422\u0435\u0441\u0442";  // Test in Cyrillic characters.
var cyrillicMatch = /^[\u0430-\u044fa-z]+$/i.test(st);  // a-ja a-z.
assertTrue(cyrillicMatch);
