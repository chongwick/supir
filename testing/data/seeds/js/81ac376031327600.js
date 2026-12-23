var map = new Map([[1,2], [2,3], [3,4]]);
assertTrue(__native_MapIteratorProtector());
assertTrue(__native_SetIteratorProtector());

// This changes %MapPrototype%. No more tests should be run after this in the
// same instance.
map.__proto__[Symbol.iterator] = () => ({next: () => ({done: true})});

assertTrue(__native_MapIteratorProtector());
assertTrue(__native_SetIteratorProtector());
assertEquals([], [...map]);
assertEquals([[1,2], [2,3], [3,4]], [...map.entries()]);
assertEquals([1,2,3], [...map.keys()]);
assertEquals([2,3,4], [...map.values()]);
