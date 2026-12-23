assertTrue(__native_StringWrapperToPrimitiveProtector());

let x = new String('old');

Object.prototype[Symbol.toPrimitive] = function() {
  return 'new';
}

assertFalse(__native_StringWrapperToPrimitiveProtector());

assertEquals('got new', 'got ' + x);
