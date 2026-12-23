function dataview() {
  const buffer = new ArrayBuffer(40);
  const dw = new DataView(buffer);
  dw.setInt8(4, 32);
  dw.setInt16(2, 152515);
  dw.setFloat64(8, 12.2536);
  return [dw.getInt16(0), dw.getInt8(4), dw.getFloat64(2), dw.getInt32(7)];
}

__native_PrepareFunctionForOptimization(dataview);
dataview();
let a1 = dataview();
__native_OptimizeFunctionOnNextCall(dataview);
let a2 = dataview();
assertEquals(a1, a2);
assertOptimized(dataview);
