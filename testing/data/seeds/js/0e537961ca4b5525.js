function invariant_typed_load(f32, idx, n) {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += f32[idx];
    sum += i;
  }
  return sum;
}

const f32 = new Float32Array([1.5, 2.5, 3.5, 4.5]);
__native_PrepareFunctionForOptimization(invariant_typed_load);
assertEquals(70, invariant_typed_load(f32, 1, 10));
__native_OptimizeFunctionOnNextCall(invariant_typed_load);
assertEquals(70, invariant_typed_load(f32, 1, 10));
assertEquals(NaN, invariant_typed_load(f32, 100, 10));

function invariant_array_load(arr, idx, n) {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += arr[idx];
    sum += i;
  }
  return sum;
}

const arr = [10, 20, 30, 40];
__native_PrepareFunctionForOptimization(invariant_array_load);
assertEquals(245, invariant_array_load(arr, 1, 10));
__native_OptimizeFunctionOnNextCall(invariant_array_load);
assertEquals(245, invariant_array_load(arr, 1, 10));
assertEquals(NaN, invariant_array_load(arr, 100, 10));

function invariant_typed_store(f32, idx, n) {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    f32[idx] = i;
    sum += f32[idx];
  }
  return sum;
}

__native_PrepareFunctionForOptimization(invariant_typed_store);
assertEquals(45, invariant_typed_store(new Float32Array(4), 1, 10));
__native_OptimizeFunctionOnNextCall(invariant_typed_store);
assertEquals(45, invariant_typed_store(new Float32Array(4), 1, 10));
assertEquals(NaN, invariant_typed_store(new Float32Array(4), 100, 10));
