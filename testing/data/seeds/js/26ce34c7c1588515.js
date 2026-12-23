var obj = { a: 1, b: 2};
var keys = Reflect.ownKeys(obj);
assertEquals(2, keys.length);
assertEquals("a", keys[0]);
assertEquals("b", keys[1]);

var obj = { a: function(){}, b: function(){} };
var keys = Reflect.ownKeys(obj);
assertEquals(2, keys.length);
assertEquals("a", keys[0]);
assertEquals("b", keys[1]);

// Check slow case
var obj = { a: 1, b: 2, c: 3 };
delete obj.b;
var keys = Reflect.ownKeys(obj)
assertEquals(2, keys.length);
assertEquals("a", keys[0]);
assertEquals("c", keys[1]);

// Check that non-enumerable properties are being returned.
var keys = Reflect.ownKeys([1, 2]);
assertEquals(3, keys.length);
assertEquals("0", keys[0]);
assertEquals("1", keys[1]);
assertEquals("string", typeof keys[0]);
assertEquals("string", typeof keys[1]);
assertEquals("length", keys[2]);

// Check that no proto properties are returned.
var obj = { foo: "foo" };
obj.__proto__ = { bar: "bar" };
keys = Reflect.ownKeys(obj);
assertEquals(1, keys.length);
assertEquals("foo", keys[0]);

// Check that getter properties are returned.
var obj = {};
obj.__defineGetter__("getter", function() {});
keys = Reflect.ownKeys(obj);
assertEquals(1, keys.length);
assertEquals("getter", keys[0]);

// Check that implementation does not access Array.prototype.
var savedConcat = Array.prototype.concat;
Array.prototype.concat = function() { return []; }
keys = Reflect.ownKeys({0: 'foo', bar: 'baz'});
assertEquals(2, keys.length);
assertEquals('0', keys[0]);
assertEquals('bar', keys[1]);
assertSame(Array.prototype, keys.__proto__);
Array.prototype.concat = savedConcat;

assertThrows(function() { Reflect.ownKeys(4) }, TypeError);
assertThrows(function() { Reflect.ownKeys("foo") }, TypeError);
assertThrows(function() { Reflect.ownKeys(true) }, TypeError);

assertEquals(Reflect.ownKeys(Object(4)), []);
assertEquals(Reflect.ownKeys(Object("foo")), ["0", "1", "2", "length"]);
assertEquals(Reflect.ownKeys(Object(true)), []);
