function checkInt32(x) {
  const result = Number.isSafeInteger(x | 0);
  __native_TurbofanStaticAssert(result);
  return result;
}

function checkUint32(x) {
  const result = Number.isSafeInteger(x >>> 0);
  __native_TurbofanStaticAssert(result);
  return result;
}

function checkSmi(array) {
  const result = Number.isSafeInteger(array[0]);
  __native_TurbofanStaticAssert(result);
  return result;
}

function checkMissing() {
  const result = Number.isSafeInteger();
  __native_TurbofanStaticAssert(result === false);
  return result;
}

function checkNonNumber() {
  const result = Number.isSafeInteger("42");
  __native_TurbofanStaticAssert(result === false);
  return result;
}

function checkTruncatedAlternative(x) {
  return (x | 0) === 1 && Number.isSafeInteger(x);
}

for (const [fn, input, expected] of [
  [checkInt32, -0x80000000, true],
  [checkUint32, -1, true],
  [checkSmi, [-42], true],
  [checkMissing, undefined, false],
  [checkNonNumber, undefined, false],
  [checkTruncatedAlternative, 1.5, false],
]) {
  __native_PrepareFunctionForOptimization(fn);
  assertSame(expected, fn(input));
  assertSame(expected, fn(input));

  __native_OptimizeFunctionOnNextCall(fn);
  assertSame(expected, fn(input));
  assertOptimized(fn);
}

function checkInt32Alternative(array, index) {
  // The typed array access records an exact Int32 alternative for index.
  const value = array[index];
  const result = Number.isSafeInteger(index);
  __native_TurbofanStaticAssert(result);
  return [value, result];
}

const typedArray = new Uint8Array([42]);
__native_PrepareFunctionForOptimization(checkInt32Alternative);
assertEquals([42, true], checkInt32Alternative(typedArray, 0));
assertEquals([undefined, true], checkInt32Alternative(typedArray, 0x7fffffff));

__native_OptimizeFunctionOnNextCall(checkInt32Alternative);
assertEquals([42, true], checkInt32Alternative(typedArray, 0));
assertEquals([undefined, true], checkInt32Alternative(typedArray, 0x7fffffff));
assertOptimized(checkInt32Alternative);
