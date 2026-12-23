assertThrows(() => {
  __native_DefineObjectOwnProperty(null, 'foo', 1);
}, TypeError, /Cannot set properties of null \(setting 'foo'\)/);

assertThrows(() => {
  __native_DefineObjectOwnProperty(null, { toString() { return 'foo' } }, 1);
}, TypeError, /Cannot set properties of null/);
