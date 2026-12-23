function test() {
  const buffer = new ArrayBuffer(1024 * 1024);
  const i32 = new Int32Array(buffer);
  i32[0] = 1;
  buffer.transfer();
  return i32[0];
}
__native_PrepareFunctionForOptimization(test);
test();
__native_OptimizeFunctionOnNextCall(test);
assertEquals(test(), undefined);
