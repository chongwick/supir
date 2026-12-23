var set = new Set([1,2,3]);

assertTrue(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());

var iterator = set.values();
iterator.next = () => ({done: true});

assertFalse(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());
assertEquals([1,2,3], [...set]);
assertEquals([[1,1],[2,2],[3,3]], [...set.entries()]);
assertEquals([1,2,3], [...set.keys()]);
assertEquals([1,2,3], [...set.values()]);
assertEquals([], [...iterator]);
