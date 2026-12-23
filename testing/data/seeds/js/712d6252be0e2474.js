var map = new Map([[1,2], [2,3], [3,4]]);
assertTrue(__native_MapIteratorProtector());

var set = new Set([1,2,3]);
assertTrue(__native_SetIteratorProtector());

var iterator = set.keys();
iterator[Symbol.iterator] = () => ({next: () => ({done: true})});

assertTrue(__native_MapIteratorProtector());
assertEquals([[1,2], [2,3], [3,4]], [...map]);
assertEquals([[1,2], [2,3], [3,4]], [...map.entries()]);
assertEquals([1,2,3], [...map.keys()]);
assertEquals([2,3,4], [...map.values()]);

assertFalse(__native_SetIteratorProtector());
assertEquals([[1,1],[2,2],[3,3]], [...set.entries()]);
assertEquals([1,2,3], [...set]);
assertEquals([1,2,3], [...set.keys()]);
assertEquals([1,2,3], [...set.values()]);
assertEquals([], [...iterator]);
