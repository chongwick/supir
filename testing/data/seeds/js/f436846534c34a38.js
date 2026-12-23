assertEquals(["abc",undefined,undefined,"c"], /(?:(a)|(b)|(c))+/.exec("abc"));
assertEquals(["ab",undefined], /(?:(a)|b)*/.exec("ab"));
