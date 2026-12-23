assertTrue(__native_StringWrapperToPrimitiveProtector());

function createStringWrapper(newTarget) {
  return Reflect.construct(String, ["content"], newTarget);
}

__native_PrepareFunctionForOptimization(createStringWrapper);
createStringWrapper(String);
__native_OptimizeFunctionOnNextCall(createStringWrapper);

class X {
  [Symbol.toPrimitive]() {
    return 'new';
  }
}

assertTrue(__native_StringWrapperToPrimitiveProtector());

let x = createStringWrapper(X);

// The protector is also invalidated when we call Reflect.construct from optimized code.
assertFalse(__native_StringWrapperToPrimitiveProtector());

assertEquals('got new', 'got ' + x);
