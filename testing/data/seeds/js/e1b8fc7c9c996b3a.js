const f64 = new Float64Array(1);
const u32 = new Uint32Array(f64.buffer);
u32[0] = 0xFFF7FFFF;
u32[1] = 0xFFF7FFFF;
const holeNan = f64[0];

function dummy(flag) {
  if (flag) {
    let q = 1;
    for (let i = 0; i < 10; ++i) q += i;
  }
  return -0;
}

function makeMin(x, flag) {
  const o = {};
  o.p = Math.min(x, x) + dummy(flag);
  return o;
}

(function testMinIdentityTurbolev() {
  __native_PrepareFunctionForOptimization(dummy);
  __native_PrepareFunctionForOptimization(makeMin);
  makeMin(1.5, false);
  makeMin(2.5, false);
  __native_OptimizeFunctionOnNextCall(makeMin);

  const victim = makeMin(holeNan, false);

  function readP() {
    return victim.p;
  }

  __native_PrepareFunctionForOptimization(readP);
  readP();
  readP();
  __native_OptimizeFunctionOnNextCall(readP);

  assertTrue(isNaN(readP()));
  victim.p = 42.5;
  assertEquals(42.5, readP());
})();

function makeMax(x, flag) {
  const o = {};
  o.p = Math.max(x, x) + dummy(flag);
  return o;
}

(function testMaxIdentityTurbolev() {
  __native_PrepareFunctionForOptimization(dummy);
  __native_PrepareFunctionForOptimization(makeMax);
  makeMax(1.5, false);
  makeMax(2.5, false);
  __native_OptimizeFunctionOnNextCall(makeMax);

  const victim = makeMax(holeNan, false);

  function readP() {
    return victim.p;
  }

  __native_PrepareFunctionForOptimization(readP);
  readP();
  readP();
  __native_OptimizeFunctionOnNextCall(readP);

  assertTrue(isNaN(readP()));
  victim.p = 84.5;
  assertEquals(84.5, readP());
})();
