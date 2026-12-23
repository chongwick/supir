assertTrue(__native_StringWrapperToPrimitiveProtector());

class MyNotString {
 [Symbol.toPrimitive]() {
   return 'new';
  }
}

let x = Reflect.construct(String, ["old"], MyNotString);

// The protector is invalidated when we create the instance.
assertFalse(__native_StringWrapperToPrimitiveProtector());

assertEquals('got new', 'got ' + x);
