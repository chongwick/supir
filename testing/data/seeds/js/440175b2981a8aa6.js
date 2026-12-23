function getLength() { return arr.length; }

var buf = new ArrayBuffer(0x10000);
var arr = new Uint8Array(buf);

__native_ArrayBufferDetach(arr.buffer);
__native_PrepareFunctionForOptimization(getLength);
assertEquals(0, getLength());
__native_OptimizeFunctionOnNextCall(getLength);
assertEquals(0, getLength());
