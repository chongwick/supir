assertTrue(__native_StringIteratorProtector());
Object.defineProperty(String.prototype, Symbol.iterator, { value: {} });
assertFalse(__native_StringIteratorProtector());
