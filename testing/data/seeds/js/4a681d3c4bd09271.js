assertTrue(__native_StringWrapperToPrimitiveProtector());

let x = new String('old');

Object.defineProperty(String.prototype, Symbol.toPrimitive,
                      {value: () => { return 'new' }});

assertFalse(__native_StringWrapperToPrimitiveProtector());

assertEquals('got new', 'got ' + x);
