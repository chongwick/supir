function getByteOffset(arr) {
  return arr.byteOffset;
}

__native_PrepareFunctionForOptimization(getByteOffset);

{
  let buffer = new ArrayBuffer(128, {maxByteLength: 1024});
  let arr = new Uint8Array(buffer, 64, 4);

  assertEquals(64, getByteOffset(arr));
  buffer.resize(0);
  assertEquals(0, getByteOffset(arr));
}

__native_OptimizeFunctionOnNextCall(getByteOffset);

{
  let buffer = new ArrayBuffer(128, {maxByteLength: 1024});
  let arr = new Uint8Array(buffer, 64, 4);

  assertEquals(64, getByteOffset(arr));
  buffer.resize(0);
  assertEquals(0, getByteOffset(arr));
}
