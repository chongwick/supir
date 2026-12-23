assertTrue(__native_StringWrapperToPrimitiveProtector());

let x = new String('old');

String.prototype.__proto__ = {
  [Symbol.toPrimitive]() {
    return 'new';
  },
};

assertFalse(__native_StringWrapperToPrimitiveProtector());

assertEquals('got new', 'got ' + x);
