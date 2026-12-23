let __v_20 = new Int32Array();
__v_20.set({
    get length() {
      __native_ArrayBufferDetach(__v_20.buffer);
    }
  });

function bar() { return array[0]; }
var array = new Float32Array(1000);
__native_PrepareFunctionForOptimization(bar);
bar();
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
