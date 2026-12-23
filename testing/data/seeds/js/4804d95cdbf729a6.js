function foo(a, b) {
  return a + b;
}
const v0 = '1';
const v1 = new String();
__native_PrepareFunctionForOptimization(foo);
foo(v0, v1);
__native_OptimizeMaglevOnNextCall(foo);
foo(v0, v1);
assertMaglevved(foo);

// This will invalidate the StringWrapperToPrimitive protector.
Reflect.construct(v1.constructor, v1, Int16Array);
assertNotMaglevved(foo);

v1.valueOf = () => ' 2';
assertEquals('1 2', foo(v0, v1));
