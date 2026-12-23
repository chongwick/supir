var a = [];
Object.defineProperty(a, '1', { get: function() {} });
var b = a.slice();
var result = b.flat();
assertEquals(1, result.length);
assertEquals(undefined, result[0]);
