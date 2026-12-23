var set = new Set([1,2,3]);

assertTrue(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());

// This changes %SetPrototype%. No more tests should be run after this in the
// same instance.
set.__proto__[Symbol.iterator] = () => ({next: () => ({done: true})});

assertFalse(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());
assertEquals([], [...set]);
assertEquals([[1,1],[2,2],[3,3]], [...set.entries()]);
assertEquals([1,2,3], [...set.keys()]);
assertEquals([1,2,3], [...set.values()]);
