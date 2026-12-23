function truncInt32(x) {
  const integer = x | 0;
  const result = Math.trunc(integer);
  __native_TurbofanStaticAssert(result === integer);
  return result;
}

function truncUint32(x) {
  const integer = x >>> 0;
  const result = Math.trunc(integer);
  // Compare the Word32 representations here. The returned Number is checked
  // against the full unsigned value below.
  __native_TurbofanStaticAssert((result | 0) === (integer | 0));
  return result;
}

function truncSmi(array) {
  const integer = array[0];
  const result = Math.trunc(integer);
  __native_TurbofanStaticAssert(result === integer);
  return result;
}

for (const [fn, input, expected] of [
  [truncInt32, -0x80000000, -0x80000000],
  [truncUint32, -1, 0xffffffff],
  [truncSmi, [-42], -42],
]) {
  __native_PrepareFunctionForOptimization(fn);
  assertEquals(expected, fn(input));
  assertEquals(expected, fn(input));

  __native_OptimizeFunctionOnNextCall(fn);
  assertEquals(expected, fn(input));
  assertOptimized(fn);
}
