const ab = new ArrayBuffer(100);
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

// Going out of bounds deopts.
assertEquals(undefined, foo(1000));
assertUnoptimized(foo);
