try {
  let array = new ArrayBuffer();
  array.constructor = {
    get [Symbol.species]() {
      __native_ArrayBufferDetach(array);
    }
  };
  array.slice();
} catch (e) {}

var array = new Int8Array(100);
function foo() {
  for (var i = 0; i < 100; i += 4) {
    array[i] = i;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
