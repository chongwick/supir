assertTrue(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());
assertTrue(__native_StringIteratorProtector());
assertTrue(__native_ArrayIteratorProtector());
Object.defineProperty([].values(), "next", { value: {}})
assertTrue(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());
assertTrue(__native_StringIteratorProtector());
assertFalse(__native_ArrayIteratorProtector());
