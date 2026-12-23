assertTrue(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());
assertTrue(__native_StringIteratorProtector());
assertTrue(__native_ArrayIteratorProtector());
Object.defineProperty(new Set(), Symbol.iterator, { value: {} });
assertFalse(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());
assertTrue(__native_StringIteratorProtector());
assertTrue(__native_ArrayIteratorProtector());
