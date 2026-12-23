assertTrue(__native_StringWrapperToPrimitiveProtector());

function createStringWrapper(newTarget) {
  return Reflect.construct(String, ["content"], newTarget);
}

__native_PrepareFunctionForOptimization(createStringWrapper);
__native_CompileBaseline(createStringWrapper);

class X {
  [Symbol.toPrimitive]() {
    return 'new';
  }
}
let x = createStringWrapper(X);

// The protector is also invalidated when we call Reflect.construct from baseline code.
assertFalse(__native_StringWrapperToPrimitiveProtector());

assertEquals('got new', 'got ' + x);
