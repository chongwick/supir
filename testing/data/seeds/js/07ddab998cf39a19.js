var iterator = 'ott'[Symbol.iterator]();

// These modifications shouldn't invalidate the String iterator protector.
iterator.__proto__.fonts = {};
assertTrue(__native_StringIteratorProtector());
iterator.__proto__[0] = 0;
assertTrue(__native_StringIteratorProtector());
