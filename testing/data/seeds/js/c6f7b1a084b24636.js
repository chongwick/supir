assertTrue(__native_StringIteratorProtector());

delete 'ott'.__proto__[Symbol.iterator];

assertFalse(__native_StringIteratorProtector());
