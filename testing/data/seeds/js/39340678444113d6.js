const ab = new ArrayBuffer(100);
var constTypedArray = new Uint16Array(ab);

function readTypedArray() {
  for (let i = 0; i < constTypedArray.length; ++i) {
    assertEquals(i, constTypedArray[i]);
  }
}
__native_NeverOptimizeFunction(readTypedArray);

function foo(i, v) {
  constTypedArray[i] = v;
}

__native_PrepareFunctionForOptimization(foo);
foo(3, 4);
foo(10, 20);

assertEquals(4, constTypedArray[3]);
assertEquals(20, constTypedArray[10]);
__native_OptimizeFunctionOnNextCall(foo);

foo(13, 14);

assertOptimized(foo);
assertEquals(14, constTypedArray[13]);

// Detaching the buffer deopts.
__native_ArrayBufferDetach(ab);
assertUnoptimized(foo);
