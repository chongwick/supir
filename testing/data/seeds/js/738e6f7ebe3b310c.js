var map = new Map([[1,2], [2,3], [3,4]]);

assertEquals([[1,2], [2,3], [3,4]], [...map]);
assertEquals([[1,2], [2,3], [3,4]], [...map.entries()]);
assertEquals([1,2,3], [...map.keys()]);
assertEquals([2,3,4], [...map.values()]);
assertTrue(__native_MapIteratorProtector());
assertTrue(__native_SetIteratorProtector());

map[Symbol.iterator] = () => ({next: () => ({done: true})});

assertTrue(__native_MapIteratorProtector());
assertTrue(__native_SetIteratorProtector());
assertEquals([], [...map]);
assertEquals([[1,2], [2,3], [3,4]], [...map.entries()]);
assertEquals([1,2,3], [...map.keys()]);
assertEquals([2,3,4], [...map.values()]);
