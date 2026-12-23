const state = [0, 0];  // [calls, valueOf calls]

function opt(f) {
  __native_PrepareFunctionForOptimization(f);
  for (let i = 0; i < 3; i++) { state[0] = 0; f(); }
  __native_OptimizeFunctionOnNextCall(f);
  state[0] = 0; f();
  assertOptimized(f);
}
__native_NeverOptimizeFunction(opt);

// Lazy deopt at the comparefn call boundary with a pending BigInt result.
(function TestLazyDeoptPendingBigInt() {
  let armed = false;
  function cmp(a, b) {
    state[0]++;
    if (armed && state[0] === 1) {
      __native_DeoptimizeFunction(f);
      return 1n;
    }
    return a - b;
  }
  __native_PrepareFunctionForOptimization(cmp);
  function f() { return [3, 1, 2].sort(cmp); }
  opt(f);

  armed = true;
  state[0] = 0;
  assertThrows(f, TypeError);
  assertEquals(1, state[0]);
})();

// Eager deopt from the Number speculation on the comparefn result.  The
// result is loaded from a PACKED_ELEMENTS array so that it is an untyped
// tagged value with a non-BigInt warmup history.
(function TestEagerDeoptPendingBigInt() {
  const results = [0, {}];
  function cmp(a, b) {
    state[0]++;
    return state[0] === 1 ? results[0] : a - b;
  }
  __native_PrepareFunctionForOptimization(cmp);
  function f() { return [3, 1, 2].sort(cmp); }
  opt(f);

  results[0] = 1n;
  state[0] = 0;
  assertThrows(f, TypeError);
  assertEquals(1, state[0]);
})();

// Same, with an object result: valueOf must run exactly once and its
// exception must propagate.
(function TestEagerDeoptPendingObject() {
  const results = [0, {}];
  function cmp(a, b) {
    state[0]++;
    return state[0] === 1 ? results[0] : a - b;
  }
  __native_PrepareFunctionForOptimization(cmp);
  function f() { return [3, 1, 2].sort(cmp); }
  opt(f);

  class ValueOfError extends Error {}
  results[0] = {
    valueOf() {
      state[1]++;
      throw new ValueOfError();
    }
  };
  state[0] = 0;
  state[1] = 0;
  assertThrows(f, ValueOfError);
  assertEquals(1, state[0]);
  assertEquals(1, state[1]);
})();
