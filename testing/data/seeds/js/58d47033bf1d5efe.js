var arr = new Uint8Array();
__native_ArrayBufferDetach(arr.buffer);

function foo() {
  return arr[Symbol.iterator]();
}

__native_PrepareFunctionForOptimization(foo);
assertThrows(foo, TypeError);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo, TypeError);
