assertTrue(__native_StringWrapperToPrimitiveProtector());

function MyString() {}
MyString.prototype[Symbol.toPrimitive] = function() {
  return 'new';
}
MyString.__proto__ = String.prototype;

assertFalse(__native_StringWrapperToPrimitiveProtector());

let x = new MyString('old');
assertEquals('got new', 'got ' + x);
