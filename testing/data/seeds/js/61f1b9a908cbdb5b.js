assertEquals([...''], []);

var str = 'ott';
assertEquals(['o', 't', 't'], [...str]);
assertTrue(__native_StringIteratorProtector());

str[Symbol.iterator] = {};
// Symbol.iterator can't be set on primitive strings, so it shouldn't invalidate
// the protector.
assertTrue(__native_StringIteratorProtector());

// This changes the String Iterator prototype. No more tests should be run after
// this in the same instance.
var iterator = str[Symbol.iterator]();
iterator.__proto__.next = () => ({value : undefined, done : true});

assertFalse(__native_StringIteratorProtector());
assertEquals([], [...str]);
