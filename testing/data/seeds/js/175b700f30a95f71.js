let ab = new ArrayBuffer();
let dv = new DataView(ab);
__native_ArrayBufferDetach(ab);

function TestByteLength(dv) {
  let caught = 0;
  for (let i = 0; i < 64; i++) {
    try {
      dv.byteLength;
    } catch (e) {
      caught++;
    }
    if (i == 2) __native_OptimizeOsr();
  }
  assertEquals(64, caught);
}
__native_PrepareFunctionForOptimization(TestByteLength);
TestByteLength(dv);

function TestByteOffset(dv) {
  let caught = 0;
  for (let i = 0; i < 64; i++) {
    try {
      dv.byteOffset;
    } catch (e) {
      caught++;
    }
    if (i == 2) __native_OptimizeOsr();
  }
  assertEquals(64, caught);
}
__native_PrepareFunctionForOptimization(TestByteOffset);
TestByteOffset(dv);
