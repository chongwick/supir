assertTrue(__native_StringWrapperToPrimitiveProtector());

class MyString extends String {
  [Symbol.toPrimitive]() {
    return 'new';
  }
}

assertFalse(__native_StringWrapperToPrimitiveProtector());

let x = new MyString('old');

assertEquals('got new', 'got ' + x);
