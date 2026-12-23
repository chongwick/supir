var set = new Set([1,2,3]);

assertTrue(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());

// This changes %SetIteratorPrototype%. No more tests should be run after this
// in the same instance.
var iterator = set[Symbol.iterator]();
iterator.__proto__.next = () => ({done: true});

assertFalse(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());
assertEquals([], [...set]);
assertEquals([], [...set.entries()]);
assertEquals([], [...set.keys()]);
assertEquals([], [...set.values()]);
assertEquals([], [...iterator]);
