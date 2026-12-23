function testDouble() {
  let v = 5.5;
  return Math.max(v, v);
}
__native_PrepareFunctionForOptimization(testDouble);
testDouble();

__native_OptimizeMaglevOnNextCall(testDouble);

assertEquals(5.5, testDouble());
assertMaglevved(testDouble);

function testObject() {
  let v = {valueOf: () => {return 1.1;}}
  return Math.max(v, v);
}
__native_PrepareFunctionForOptimization(testObject);
testObject();

__native_OptimizeMaglevOnNextCall(testObject);

assertEquals(1.1, testObject());
assertNotMaglevved(testObject);
