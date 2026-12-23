function test() {
  const ab = new ArrayBuffer(2996, { maxByteLength: 8588995 });
  const dv = new DataView(ab);
  const len = dv.byteLength;
  return len >= 255;
}

__native_PrepareFunctionForOptimization(test);
assertTrue(test());
assertTrue(test());
__native_OptimizeFunctionOnNextCall(test);
assertTrue(test());
assertOptimized(test);
