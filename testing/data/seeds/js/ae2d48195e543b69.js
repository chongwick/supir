assertTrue(__native_StringWrapperToPrimitiveProtector());

let x = new String('old');

x[Symbol.toPrimitive] = () => { return 'new' };

assertFalse(__native_StringWrapperToPrimitiveProtector());

assertEquals('got new', 'got ' + x);
