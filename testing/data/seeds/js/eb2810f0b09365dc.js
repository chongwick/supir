var map = new Map([[1,2], [2,3], [3,4]]);
assertTrue(__native_MapIteratorProtector());
assertTrue(__native_SetIteratorProtector());

var iterator = map.values();
iterator.next = () => ({done: true});

assertFalse(__native_MapIteratorProtector());
assertTrue(__native_SetIteratorProtector());
assertEquals([[1,2], [2,3], [3,4]], [...map]);
assertEquals([[1,2], [2,3], [3,4]], [...map.entries()]);
assertEquals([1,2,3], [...map.keys()]);
assertEquals([2,3,4], [...map.values()]);
assertEquals([], [...iterator]);
