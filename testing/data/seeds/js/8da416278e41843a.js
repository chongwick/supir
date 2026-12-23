assertTrue({x:12}.hasOwnProperty('x'));
assertFalse({x:12}.hasOwnProperty('y'));

// Check for strings.
assertTrue(''.hasOwnProperty('length'));
assertTrue(Object.prototype.hasOwnProperty.call('', 'length'));

// Check for numbers.
assertFalse((123).hasOwnProperty('length'));
assertFalse(Object.prototype.hasOwnProperty.call(123, 'length'));

// Frozen object.
// Check for objects.
assertTrue(Object.freeze({x:12}).hasOwnProperty('x'));
assertFalse(Object.freeze({x:12}).hasOwnProperty('y'));

// Check for strings.
assertTrue(Object.freeze('').hasOwnProperty('length'));
assertTrue(Object.prototype.hasOwnProperty.call(Object.freeze(''), 'length'));

// Check for numbers.
assertFalse(Object.freeze(123).hasOwnProperty('length'));
assertFalse(Object.prototype.hasOwnProperty.call(Object.freeze(123), 'length'));

// Direct vs. inherited properties.
var o = ['exist'];
Object.freeze(o);
assertTrue(o.hasOwnProperty('0'));
assertFalse(o.hasOwnProperty('toString'));
assertFalse(o.hasOwnProperty('hasOwnProperty'));

// Using hasOwnProperty as a property name.
var foo = ['a'];
foo.hasOwnProperty = function() { return false; };
Object.freeze(foo);
assertFalse(foo.hasOwnProperty('0')); // always returns false.

// Use another Object's hasOwnProperty
// and call it with 'this' set to foo.
assertTrue(({}).hasOwnProperty.call(foo, '0'));

// It's also possible to use the hasOwnProperty property
// from the Object prototype for this purpose.
assertTrue(Object.prototype.hasOwnProperty.call(foo, '0'));

// Check for null or undefined
var o = Object.freeze([, null, undefined, 'a', 1, Symbol('2')]);
assertFalse(o.hasOwnProperty('0')); // hole
assertTrue(o.hasOwnProperty('1'));
assertTrue(o.hasOwnProperty('2'));
assertTrue(o.hasOwnProperty('3'));
assertTrue(o.hasOwnProperty('4'));
assertTrue(o.hasOwnProperty('5'));
assertFalse(o.hasOwnProperty('6')); // out of bounds

// Sealed object.
// Check for objects.
assertTrue(Object.seal({x:12}).hasOwnProperty('x'));
assertFalse(Object.seal({x:12}).hasOwnProperty('y'));

// Check for strings.
assertTrue(Object.seal('').hasOwnProperty('length'));
assertTrue(Object.prototype.hasOwnProperty.call(Object.seal(''), 'length'));

// Check for numbers.
assertFalse(Object.seal(123).hasOwnProperty('length'));
assertFalse(Object.prototype.hasOwnProperty.call(Object.seal(123), 'length'));

// Direct vs. inherited properties.
var o = ['exist'];
Object.seal(o);
assertTrue(o.hasOwnProperty('0'));
assertFalse(o.hasOwnProperty('toString'));
assertFalse(o.hasOwnProperty('hasOwnProperty'));

// Using hasOwnProperty as a property name.
var foo = ['a'];
foo.hasOwnProperty = function() { return false; };
Object.seal(foo);
assertFalse(foo.hasOwnProperty('0')); // always returns false.

// Use another Object's hasOwnProperty
// and call it with 'this' set to foo.
assertTrue(({}).hasOwnProperty.call(foo, '0'));

// It's also possible to use the hasOwnProperty property
// from the Object prototype for this purpose.
assertTrue(Object.prototype.hasOwnProperty.call(foo, '0'));

// Check for null or undefined
var o = Object.seal([, null, undefined, 'a', 1, Symbol('2')]);
assertFalse(o.hasOwnProperty('0')); // hole.
assertTrue(o.hasOwnProperty('1'));
assertTrue(o.hasOwnProperty('2'));
assertTrue(o.hasOwnProperty('3'));
assertTrue(o.hasOwnProperty('4'));
assertTrue(o.hasOwnProperty('5'));
assertFalse(o.hasOwnProperty('6')); // out of bounds.

// Non-extensible object.
// Check for objects.
assertTrue(Object.preventExtensions({x:12}).hasOwnProperty('x'));
assertFalse(Object.preventExtensions({x:12}).hasOwnProperty('y'));

// Check for strings.
assertTrue(Object.preventExtensions('').hasOwnProperty('length'));
assertTrue(Object.prototype.hasOwnProperty.call(Object.preventExtensions(''), 'length'));

// Check for numbers.
assertFalse(Object.preventExtensions(123).hasOwnProperty('length'));
assertFalse(Object.prototype.hasOwnProperty.call(Object.preventExtensions(123), 'length'));

// Direct vs. inherited properties.
var o = ['exist'];
Object.preventExtensions(o);
assertTrue(o.hasOwnProperty('0'));
assertFalse(o.hasOwnProperty('toString'));
assertFalse(o.hasOwnProperty('hasOwnProperty'));

// Using hasOwnProperty as a property name.
var foo = ['a'];
foo.hasOwnProperty = function() { return false; };
Object.preventExtensions(foo);
assertFalse(foo.hasOwnProperty('0')); // always returns false.

// Use another Object's hasOwnProperty
// and call it with 'this' set to foo.
assertTrue(({}).hasOwnProperty.call(foo, '0'));

// It's also possible to use the hasOwnProperty property
// from the Object prototype for this purpose.
assertTrue(Object.prototype.hasOwnProperty.call(foo, '0'));

// Check for null or undefined.
var o = Object.preventExtensions([, null, undefined, 'a', 1, Symbol('2')]);
assertFalse(o.hasOwnProperty('0')); // hole.
assertTrue(o.hasOwnProperty('1'));
assertTrue(o.hasOwnProperty('2'));
assertTrue(o.hasOwnProperty('3'));
assertTrue(o.hasOwnProperty('4'));
assertTrue(o.hasOwnProperty('5'));
assertFalse(o.hasOwnProperty('6')); // out of bounds.
