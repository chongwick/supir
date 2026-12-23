assertTrue(__native_StringWrapperToPrimitiveProtector());

class MyNotString {
 [Symbol.toPrimitive]() {
   return 'new';
  }
}

let x1 = Reflect.construct(String, ["old"]);

// The protector is not invalidated when calling Reflect.construct without a
// separate new.target.
assertTrue(__native_StringWrapperToPrimitiveProtector());

assertEquals('got old', 'got ' + x1);

let x2 = Reflect.construct(MyNotString, ["old"], String);

// The protector is not invalidated when not constructing string wrappers.
assertTrue(__native_StringWrapperToPrimitiveProtector());

assertThrows(() => { 'throws ' + x2; });
