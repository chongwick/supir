assertTrue(__native_StringWrapperToPrimitiveProtector());

class MyMiddle extends String {}

class MyString extends MyMiddle {
  [Symbol.toPrimitive]() {
    return 'new';
  }
}

assertFalse(__native_StringWrapperToPrimitiveProtector());

let x = new MyString('old');

assertEquals('got new', 'got ' + x);
