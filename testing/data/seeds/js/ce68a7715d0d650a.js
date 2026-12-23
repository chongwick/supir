function roundTwice(x) {
  const rounded = Math.fround(x);
  const result = Math.fround(rounded);
  __native_TurbofanStaticAssert(Object.is(rounded, result));
  return result;
}

function roundOnce(x) {
  return Math.fround(x);
}

function roundAfterInlining(x) {
  const rounded = roundOnce(x);
  const result = Math.fround(rounded);
  // Both conversions to Word32 must use the same rounded value after inlining.
  __native_TurbofanStaticAssert((rounded | 0) === (result | 0));
  return result;
}

const inputs = [0.1, -0, -1e-50, NaN, Infinity, -Infinity, 1e40];
__native_PrepareFunctionForOptimization(roundOnce);
for (const input of inputs) roundOnce(input);

for (const fn of [roundTwice, roundAfterInlining]) {
  __native_PrepareFunctionForOptimization(fn);
  for (const input of inputs) assertSame(Math.fround(input), fn(input));

  __native_OptimizeFunctionOnNextCall(fn);
  for (const input of inputs) assertSame(Math.fround(input), fn(input));
  assertOptimized(fn);
}

function roundConstants() {
  const rounded = Math.fround(0.1);
  const underflow = Math.fround(-1e-50);
  // The last double below the float32 overflow midpoint and the midpoint.
  const maxFinite = Math.fround(3.4028235677973362e38);
  const overflow = Math.fround(3.4028235677973366e38);
  __native_TurbofanStaticAssert(rounded === 0.10000000149011612);
  __native_TurbofanStaticAssert(Object.is(underflow, -0));
  __native_TurbofanStaticAssert(maxFinite === 3.4028234663852886e38);
  __native_TurbofanStaticAssert(overflow === Infinity);
  return [rounded, underflow, maxFinite, overflow];
}

const expected = [0.10000000149011612, -0, 3.4028234663852886e38, Infinity];
__native_PrepareFunctionForOptimization(roundConstants);
assertEquals(expected, roundConstants());
__native_OptimizeFunctionOnNextCall(roundConstants);
assertEquals(expected, roundConstants());
assertOptimized(roundConstants);
