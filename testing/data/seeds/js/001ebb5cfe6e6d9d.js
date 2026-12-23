assertTrue(__native_StringWrapperToPrimitiveProtector());

let x = new String('old');

Object.defineProperty(x, 'valueOf',
                      {value: () => { return 'new' }});

assertFalse(__native_StringWrapperToPrimitiveProtector());

assertEquals('got new', 'got ' + x);
