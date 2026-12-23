var map = new Map([[1,2], [2,3], [3,4]]);
assertTrue(__native_MapIteratorProtector());
assertTrue(__native_SetIteratorProtector());

// This changes %MapIteratorPrototype%. No more tests should be run after this
// in the same instance.
var iterator = map[Symbol.iterator]();
iterator.__proto__.next = () => ({done: true});

assertFalse(__native_MapIteratorProtector());
assertTrue(__native_SetIteratorProtector());
assertEquals([], [...map]);
assertEquals([], [...map.entries()]);
assertEquals([], [...map.keys()]);
assertEquals([], [...map.values()]);
assertEquals([], [...iterator]);
