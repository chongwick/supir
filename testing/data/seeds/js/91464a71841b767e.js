assertTrue(__native_StringWrapperToPrimitiveProtector());

class MyNotString {
 [Symbol.toPrimitive]() {
   return 'new';
  }
}

let x = new MyNotString();
assertEquals('got new', 'got ' + x);

// Setting the toPrimitive symbol in a class unrelated to string wrappers won't
// invalidate the protector.
assertTrue(__native_StringWrapperToPrimitiveProtector());

// Also creating normal string wrappers won't invalidate the protector.
new String("nothing");
assertTrue(__native_StringWrapperToPrimitiveProtector());
