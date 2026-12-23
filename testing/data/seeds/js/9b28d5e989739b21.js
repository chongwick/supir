const iterable = [123.123];
assertTrue(__native_HasDoubleElements(iterable))

iterable.length = 0;
assertTrue(__native_HasDoubleElements(iterable))

// Should not throw here.
let map = new Map(iterable);
assertEquals(0, map.size);
new WeakMap(iterable); // WeakMap does not have a size
