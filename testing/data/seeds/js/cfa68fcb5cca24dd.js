function getDouble() {
  return 5.5;
}
__native_PrepareFunctionForOptimization(getDouble);

function getNaN() {
  return NaN;
}
__native_PrepareFunctionForOptimization(getNaN);

function getMinusZero() {
  return -0.0;
}
__native_PrepareFunctionForOptimization(getMinusZero);

function getInfinity() {
  return Infinity;
}
__native_PrepareFunctionForOptimization(getInfinity);

function getTrue() {
  return true;
}
__native_PrepareFunctionForOptimization(getTrue);

function getFalse() {
  return false;
}
__native_PrepareFunctionForOptimization(getFalse);

function getUndefined() {
  return undefined;
}
__native_PrepareFunctionForOptimization(getUndefined);

function getNull() {
  return null;
}
__native_PrepareFunctionForOptimization(getNull);

function test(f) {
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeMaglevOnNextCall(f);
  f();
  assertMaglevved(f);
}

function testDoubles() {
  assertEquals(5.5, Math.min(getDouble(), 6.2));
  assertTrue(Object.is(-0, Math.min(getMinusZero(), 0.0)));
  assertTrue(isNaN(Math.min(5.2, getNaN())));
  assertSame(Infinity, Math.min(getInfinity(), getInfinity()));
}

test(testDoubles);

function testOddballs() {
  assertTrue(isNaN(Math.min(5.2, getUndefined())));
  assertEquals(1, Math.min(getTrue(), 6));
  assertEquals(0, Math.min(getFalse(), 5));
  assertEquals(0, Math.min(5, getNull()));
}

test(testOddballs);
