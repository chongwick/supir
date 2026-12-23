assertTrue(__native_StringWrapperToPrimitiveProtector());

let x = new String('old');

delete String.prototype.valueOf;

assertFalse(__native_StringWrapperToPrimitiveProtector());

// If valueOf doesn't exist, then toString is used.
String.prototype.toString = function() { return 'new'; };

assertEquals('got new', 'got ' + x);
