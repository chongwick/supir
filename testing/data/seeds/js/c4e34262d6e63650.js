var key1 = {};
var key2 = {};
var map = new WeakMap;

// Adding hidden properties preserves map sharing. Putting the key into
// a WeakMap will cause the first hidden property to be added.
assertTrue(__native_HaveSameMap(key1, key2));
map.set(key1, 1);
map.set(key2, 2);
assertTrue(__native_HaveSameMap(key1, key2));
