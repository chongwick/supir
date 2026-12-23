assertTrue(__native_StringWrapperToPrimitiveProtector());

class MyString {
 [Symbol.toPrimitive]() {
   return 'new';
  }
}
MyString.__proto__ = String.prototype;

assertFalse(__native_StringWrapperToPrimitiveProtector());

let x = new MyString('old');
assertEquals('got new', 'got ' + x);
