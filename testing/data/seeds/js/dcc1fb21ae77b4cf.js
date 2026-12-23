assertTrue(__native_StringWrapperToPrimitiveProtector());

class MyMiddle {}

class MyString extends MyMiddle {
 [Symbol.toPrimitive]() {
   return 'new';
  }
}
MyMiddle.__proto__ = String.prototype;

assertFalse(__native_StringWrapperToPrimitiveProtector());

let x = new MyString('old');
assertEquals('got new', 'got ' + x);
