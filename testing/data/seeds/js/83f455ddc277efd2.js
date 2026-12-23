function getNumberIsNaN() {
  return Number.isNaN;
}
__native_DisableEagerInlining(getNumberIsNaN);

function getGlobalIsNaN() {
  return isNaN;
}
__native_DisableEagerInlining(getGlobalIsNaN);

// Make the Call IC megamorphic so graph building emits a generic Call node.
function callPoly(fn, x) {
  return fn(x);
}

__native_PrepareFunctionForOptimization(getNumberIsNaN);
__native_PrepareFunctionForOptimization(getGlobalIsNaN);
__native_PrepareFunctionForOptimization(callPoly);

callPoly(Number.isNaN, 1.5);
callPoly(Number.isFinite, 1.5);
callPoly(isNaN, 1.5);
callPoly(isFinite, 1.5);
callPoly(x => x === 0, 1.5);

// Tagged Number input (Smi or HeapNumber) forces UnsafeNumberToFloat64 as
// Float64IsNan's input.
function testNumberIsNaN(box, useSmi) {
  const fn = getNumberIsNaN();
  const x = useSmi ? 7 : box.v;
  const r = callPoly(fn, x);
  let mask = 0;
  if (r === true) mask |= 1;
  if (r === false) mask |= 2;
  if (r) mask |= 4;
  if (!r) mask |= 8;
  return mask;
}

function testGlobalIsNaN(box, useSmi) {
  const fn = getGlobalIsNaN();
  const x = useSmi ? 7 : box.v;
  const r = callPoly(fn, x);
  let mask = 0;
  if (r === true) mask |= 1;
  if (r === false) mask |= 2;
  if (r) mask |= 4;
  if (!r) mask |= 8;
  return mask;
}

const boxNum = { v: 1.5 };
const boxNaN = { v: NaN };

for (const fn of [testNumberIsNaN, testGlobalIsNaN]) {
  __native_PrepareFunctionForOptimization(fn);
  assertEquals(2 | 8, fn(boxNum, true));
  assertEquals(2 | 8, fn(boxNum, false));
  assertEquals(1 | 4, fn(boxNaN, false));

  __native_OptimizeFunctionOnNextCall(fn);
  assertEquals(2 | 8, fn(boxNum, true));
  assertEquals(2 | 8, fn(boxNum, false));
  assertEquals(1 | 4, fn(boxNaN, false));
}
