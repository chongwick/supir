assertTrue(__native_StringWrapperToPrimitiveProtector());

let x = new String('old');

String.prototype.valueOf = function() {
  return 'new';
}

assertFalse(__native_StringWrapperToPrimitiveProtector());

assertEquals('got new', 'got ' + x);
