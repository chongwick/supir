const ab = new ArrayBuffer(100);
var constTypedArray = new Float32Array(ab);

function fillTypedArray() {
  for (let i = 0; i < constTypedArray.length; ++i) {
    constTypedArray[i] = i + 0.5;
  }
}
__native_NeverOptimizeFunction(fillTypedArray);

fillTypedArray();

function foo(i) {
  return constTypedArray[i];
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(3.5, foo(3));
assertEquals(10.5, foo(10));

__native_OptimizeFunctionOnNextCall(foo);

function test() {
  for (let i = 0; i < constTypedArray.length; ++i) {
    assertEquals(i + 0.5, foo(i));
  }
}
__native_NeverOptimizeFunction(test);
test();

assertOptimized(foo);
