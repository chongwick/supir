var re = /x/g;
Object.defineProperty(re, 'lastIndex', {writable: false});
assertThrows(() => re.exec(""), TypeError);
assertThrows(() => re.exec("x"), TypeError);

var re = /x/y;
Object.defineProperty(re, 'lastIndex', {writable: false});
assertThrows(() => re.exec(""), TypeError);
assertThrows(() => re.exec("x"), TypeError);

var re = /x/;
Object.defineProperty(re, 'lastIndex', {writable: false});
assertEquals(null, re.exec(""));
assertEquals(["x"], re.exec("x"));
