const ab = new ArrayBuffer(100);
var constTypedArray = new Float32Array(ab);

function readTypedArray() {
  for (let i = 0; i < constTypedArray.length; ++i) {
    assertEquals(i + 0.5, constTypedArray[i]);
  }
}
__native_NeverOptimizeFunction(readTypedArray);

function foo(i, v) {
  constTypedArray[i] = v;
}

__native_PrepareFunctionForOptimization(foo);
foo(3, 4.5);
foo(10, 20.5);

assertEquals(4.5, constTypedArray[3]);
assertEquals(20.5, constTypedArray[10]);

__native_OptimizeFunctionOnNextCall(foo);

function test() {
  for (let i = 0; i < constTypedArray.length; ++i) {
    foo(i, i + 0.5);
  }
  readTypedArray();
}
__native_NeverOptimizeFunction(test);
test();

assertOptimized(foo);
