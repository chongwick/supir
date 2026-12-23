const ab = new ArrayBuffer(100, {maxByteLength: 300});
var constTypedArray = new Uint16Array(ab);

function fillTypedArray() {
  for (let i = 0; i < constTypedArray.length; ++i) {
    constTypedArray[i] = i;
  }
}
__native_NeverOptimizeFunction(fillTypedArray);

fillTypedArray();

function foo(i) {
  return constTypedArray[i];
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(3, foo(3));
assertEquals(10, foo(10));

__native_OptimizeFunctionOnNextCall(foo);

assertEquals(3, foo(3));
assertEquals(10, foo(10));

assertOptimized(foo);

// We don't optimize loading from the constant typed array, so we then also
// don't deopt if we read out of bounds, the array buffer is detached, etc.
assertEquals(undefined, foo(1000));
assertOptimized(foo);

ab.resize(50);
assertEquals(undefined, foo(30));
assertOptimized(foo);

__native_ArrayBufferDetach(ab);
assertOptimized(foo);
