assertTrue(__native_SetIteratorProtector());
assertTrue(__native_MapIteratorProtector());
assertTrue(__native_StringIteratorProtector());
assertTrue(__native_ArrayIteratorProtector());
const iteratorPrototype = Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()))
Object.defineProperty(iteratorPrototype, Symbol.iterator, { value: {} });
assertFalse(__native_SetIteratorProtector());
assertFalse(__native_MapIteratorProtector());
assertTrue(__native_StringIteratorProtector());
assertTrue(__native_ArrayIteratorProtector());
