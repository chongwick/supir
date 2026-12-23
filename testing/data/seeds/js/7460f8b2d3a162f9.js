var set = new Set([1,2,3]);

assertEquals([1,2,3], [...set]);
assertEquals([[1,1],[2,2],[3,3]], [...set.entries()]);
assertEquals([1,2,3], [...set.keys()]);
assertEquals([1,2,3], [...set.values()]);
assertTrue(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());

set[Symbol.iterator] = () => ({next: () => ({done: true})});

assertFalse(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());
assertEquals([], [...set]);
assertEquals([[1,1],[2,2],[3,3]], [...set.entries()]);
assertEquals([1,2,3], [...set.keys()]);
assertEquals([1,2,3], [...set.values()]);
