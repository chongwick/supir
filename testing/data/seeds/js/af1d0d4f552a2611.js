function testTruncatedShiftLeft(a) {
  return BigInt.asIntN(62, a << 1073741823n) + 1n;
}
__native_PrepareFunctionForOptimization(testTruncatedShiftLeft);
assertEquals(1n, testTruncatedShiftLeft(0n));
__native_OptimizeFunctionOnNextCall(testTruncatedShiftLeft);
assertEquals(1n, testTruncatedShiftLeft(0n));
assertOptimized(testTruncatedShiftLeft);
assertThrows(() => testTruncatedShiftLeft(2n), RangeError);

function testTruncatedNegativeShiftRight(a) {
  return BigInt.asIntN(62, a >> -1073741823n) + 1n;
}
__native_PrepareFunctionForOptimization(testTruncatedNegativeShiftRight);
assertEquals(1n, testTruncatedNegativeShiftRight(0n));
__native_OptimizeFunctionOnNextCall(testTruncatedNegativeShiftRight);
assertEquals(1n, testTruncatedNegativeShiftRight(0n));
assertOptimized(testTruncatedNegativeShiftRight);
assertThrows(() => testTruncatedNegativeShiftRight(2n), RangeError);

const largeShift = 2n ** 62n;
function testTruncatedLargeShiftLeft(a) {
  return BigInt.asIntN(62, a << largeShift);
}
__native_PrepareFunctionForOptimization(testTruncatedLargeShiftLeft);
assertEquals(0n, testTruncatedLargeShiftLeft(0n));
__native_OptimizeFunctionOnNextCall(testTruncatedLargeShiftLeft);
assertEquals(0n, testTruncatedLargeShiftLeft(0n));
assertOptimized(testTruncatedLargeShiftLeft);
assertThrows(() => testTruncatedLargeShiftLeft(1n), RangeError);

function testUnusedShiftLeft(a) {
  const b = a + 0n;
  b << 1073741823n;
  return 42;
}
__native_PrepareFunctionForOptimization(testUnusedShiftLeft);
assertEquals(42, testUnusedShiftLeft(0n));
__native_OptimizeFunctionOnNextCall(testUnusedShiftLeft);
assertEquals(42, testUnusedShiftLeft(0n));
assertOptimized(testUnusedShiftLeft);
assertThrows(() => testUnusedShiftLeft(2n), RangeError);
