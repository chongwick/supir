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
  assertEquals(6.2, Math.max(getDouble(), 6.2));
  assertFalse(Object.is(-0, Math.max(getMinusZero(), 0.0)));
  assertTrue(isNaN(Math.max(5.2, getNaN())));
  assertSame(Infinity, Math.max(123, getInfinity()));
}

test(testDoubles);

function testOddballs() {
  assertTrue(isNaN(Math.max(5.2, getUndefined())));
  assertEquals(1, Math.max(getTrue(), 0));
  assertEquals(0, Math.max(getFalse(), -5));
  assertEquals(0, Math.max(-5, getNull()));
}

test(testOddballs);
