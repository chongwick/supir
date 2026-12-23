function testShift(x) {
  return Math.clz32(x >>> 0);
}

__native_PrepareFunctionForOptimization(testShift);
assertEquals(32, testShift(0));
assertEquals(31, testShift(1));
assertEquals(0, testShift(-1));

__native_OptimizeMaglevOnNextCall(testShift);
assertEquals(0, testShift(-1));
assertEquals(0, testShift(-2));
assertEquals(31, testShift(1));
assertEquals(32, testShift(0));
assertMaglevved(testShift);

// Uint32 from Uint32Array load.
const u32 = new Uint32Array([0x80000000, 0xffffffff, 1, 0]);
function testTypedArray(arr, i) {
  return Math.clz32(arr[i]);
}

__native_PrepareFunctionForOptimization(testTypedArray);
assertEquals(0, testTypedArray(u32, 0));
assertEquals(31, testTypedArray(u32, 2));

__native_OptimizeMaglevOnNextCall(testTypedArray);
assertEquals(0, testTypedArray(u32, 0));
assertEquals(0, testTypedArray(u32, 1));
assertEquals(31, testTypedArray(u32, 2));
assertEquals(32, testTypedArray(u32, 3));
assertMaglevved(testTypedArray);

// Uint32Constant > INT32_MAX via inlining.
function toUint32(x) {
  return x >>> 0;
}
function testConstUint32() {
  return Math.clz32(toUint32(-1));
}

__native_PrepareFunctionForOptimization(toUint32);
__native_PrepareFunctionForOptimization(testConstUint32);
assertEquals(0xffffffff, toUint32(-1));
assertEquals(0, testConstUint32());

__native_OptimizeMaglevOnNextCall(testConstUint32);
assertEquals(0, testConstUint32());
assertMaglevved(testConstUint32);

// IntPtr inputs exceeding INT32_MAX (and UINT32_MAX) on 64-bit platforms.
if (__native_Is64Bit()) {
  const ab = new ArrayBuffer(0x100000001);
  const taSmall = new Uint8Array(8);
  const ta2G = new Uint8Array(ab, 0, 0x80000000);
  const ta4G = new Uint8Array(ab, 0, 0x100000000);
  const ta4G1 = new Uint8Array(ab);

  // Dynamic LoadTypedArrayLength.
  function testTypedArrayLength(ta) {
    return Math.clz32(ta.length);
  }

  __native_PrepareFunctionForOptimization(testTypedArrayLength);
  assertEquals(28, testTypedArrayLength(taSmall));
  assertEquals(0, testTypedArrayLength(ta2G));

  __native_OptimizeMaglevOnNextCall(testTypedArrayLength);
  assertEquals(28, testTypedArrayLength(taSmall));
  assertEquals(0, testTypedArrayLength(ta2G));
  assertEquals(32, testTypedArrayLength(ta4G));
  assertEquals(31, testTypedArrayLength(ta4G1));
  assertMaglevved(testTypedArrayLength);

  // Constant IntPtrConstant > INT32_MAX / UINT32_MAX.
  function testConstTypedArrayLength2G() {
    return Math.clz32(ta2G.length);
  }
  function testConstTypedArrayLength4G() {
    return Math.clz32(ta4G.length);
  }

  __native_PrepareFunctionForOptimization(testConstTypedArrayLength2G);
  assertEquals(0, testConstTypedArrayLength2G());
  __native_OptimizeMaglevOnNextCall(testConstTypedArrayLength2G);
  assertEquals(0, testConstTypedArrayLength2G());
  assertMaglevved(testConstTypedArrayLength2G);

  __native_PrepareFunctionForOptimization(testConstTypedArrayLength4G);
  assertEquals(32, testConstTypedArrayLength4G());
  __native_OptimizeMaglevOnNextCall(testConstTypedArrayLength4G);
  assertEquals(32, testConstTypedArrayLength4G());
  assertMaglevved(testConstTypedArrayLength4G);

  // Dynamic LoadDataViewByteLength.
  const dv2G = new DataView(ab, 0, 0x80000000);
  const dv4G = new DataView(ab, 0, 0x100000000);
  const dv4G1 = new DataView(ab);
  function testDataViewByteLength(dv) {
    return Math.clz32(dv.byteLength);
  }

  __native_PrepareFunctionForOptimization(testDataViewByteLength);
  assertEquals(0, testDataViewByteLength(dv2G));

  __native_OptimizeMaglevOnNextCall(testDataViewByteLength);
  assertEquals(0, testDataViewByteLength(dv2G));
  assertEquals(32, testDataViewByteLength(dv4G));
  assertEquals(31, testDataViewByteLength(dv4G1));
  assertMaglevved(testDataViewByteLength);
}
