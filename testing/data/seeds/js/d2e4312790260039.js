function array_buffer_load(arr) {
  return arr[1];
}

let float32_arr = new Float32Array(10);
float32_arr[1] = 16.625;
__native_PrepareFunctionForOptimization(array_buffer_load);
assertEquals(16.625, array_buffer_load(float32_arr));
__native_OptimizeFunctionOnNextCall(array_buffer_load);
assertEquals(16.625, array_buffer_load(float32_arr));
assertOptimized(array_buffer_load);

// Invalidating ArrayBufferDetachingProtector.
let int32_arr = new Int32Array(10);
new Int32Array(int32_arr.buffer);
__native_ArrayBufferDetach(int32_arr.buffer);
// This might have triggered a deopt of `array_buffer_load`.
assertEquals(16.625, array_buffer_load(float32_arr));

// Reopting without the protector valid.
__native_OptimizeFunctionOnNextCall(array_buffer_load);
assertEquals(16.625, array_buffer_load(float32_arr));
assertOptimized(array_buffer_load);
