const f64 = new Float64Array(1);
const u32 = new Uint32Array(f64.buffer);
u32[0] = 0xFFF7FFFF;
u32[1] = 0xFFF7FFFF;

function test(packed_arr, ta) {
  let inlined_arr = [1.0, 1.1];
  let res = ta[0] * inlined_arr[0];
  packed_arr[0] = res;
}

__native_PrepareFunctionForOptimization(test);
test([1.1, 2.2], f64);
__native_OptimizeFunctionOnNextCall(test);

const packed = [10.1, 20.2];
test(packed, f64);

assertTrue(0 in packed);
assertEquals(NaN, packed[0]);
assertFalse(packed.includes(undefined));
assertEquals('[null,20.2]', JSON.stringify(packed));
