(function TestDeadUnusedPhi() {
  function inner(c, skip, a, b) {
    const v = c ? 's' : 2;
    if (skip) return 0;
    const d1 = v + 1;
    const d2 = v + 2;
    const p = a ? d1 : d2;
    let res = true;
    if (a) {
      const safe = Number.isSafeInteger(p);
      res = b ? safe : !safe;
    }
    return res ? 1 : 0;
  }

  function foo(skip, a, b) {
    return inner(true, skip, a, b);
  }

  __native_PrepareFunctionForOptimization(inner);
  __native_PrepareFunctionForOptimization(foo);
  inner(false, false, true, true);
  inner(false, false, true, false);
  inner(false, true, false, false);
  foo(true, false, false);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(true, false, false));
  assertEquals(0, foo(false, true, true));
  assertEquals(1, foo(false, true, false));
})();

(function TestDeadUnusedPhiInBranches() {
  function inner(c, skip, a, b) {
    const v = c ? 's' : 2;
    if (skip) return 0;
    let p;
    if (a) {
      p = (v / 1) | 0;
    } else {
      p = (v / 2) | 0;
    }
    const safe = Number.isSafeInteger(p);
    return (b ? safe : !safe) ? 1 : 0;
  }

  function foo(skip, a, b) {
    return inner(true, skip, a, b);
  }

  __native_PrepareFunctionForOptimization(inner);
  __native_PrepareFunctionForOptimization(foo);
  inner(false, false, true, true);
  inner(false, false, false, false);
  inner(false, true, false, false);
  foo(true, false, false);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(true, false, false));
  assertEquals(1, foo(false, true, true));
  assertEquals(0, foo(false, false, false));
})();

(function TestDeadUnusedTypeGuard() {
  // Ensure {b, x} transitions to a Tagged field representation for x, while
  // smi_obj keeps x as a mutable Smi field on a separate map tree.
  const tagged_template = {b: 1, x: 'k'};
  const smi_obj = {a: 1, x: 1};
  smi_obj.x = 2;

  function noop() {}
  function readSmi(o) {
    return o.x;
  }

  function inner(c, p, skip, a, b) {
    const w = p + 0;
    const big = w + 5000000000;
    const local = {b: 1, x: c ? big : 1};
    const o = c ? local : smi_obj;
    if (skip) return 0;
    const safe = Number.isSafeInteger(readSmi(o));
    noop();
    let res = true;
    if (a) {
      res = b ? safe : !safe;
    }
    return res ? 1 : 0;
  }

  function foo(p, skip, a, b) {
    return inner(true, p, skip, a, b);
  }

  __native_PrepareFunctionForOptimization(noop);
  __native_PrepareFunctionForOptimization(readSmi);
  __native_PrepareFunctionForOptimization(inner);
  __native_PrepareFunctionForOptimization(foo);
  readSmi(smi_obj);
  inner(false, 1, false, true, true);
  inner(false, 2, false, true, false);
  inner(false, 1, true, false, false);
  foo(1, true, false, false);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(1, true, false, false));
  assertEquals(1, foo(1, false, true, true));
  assertEquals(0, foo(1, false, true, false));
  assertEquals('k', tagged_template.x);
})();

(function TestDeadUnusedDeadValue() {
  class DoubleHolder extends Array {}
  function noop() {}
  const state = {a: false, b: false};

  function doubleGetter() {
    const a = state.a;
    const b = state.b;
    const safe = Number.isSafeInteger(this[0]);
    noop();
    let res = true;
    if (a) {
      res = b ? safe : !safe;
    }
    return res ? 1 : 0;
  }

  function arrayGetter() {
    return this[0];
  }

  Object.defineProperty(DoubleHolder.prototype, 'prop', {get: doubleGetter});
  Object.defineProperty(Array.prototype, 'prop', {get: arrayGetter});

  function access(o) {
    return o.prop;
  }

  function foo(...args) {
    return access(args);
  }

  const double_arr = new DoubleHolder();
  double_arr[0] = 1.5;

  __native_PrepareFunctionForOptimization(noop);
  __native_PrepareFunctionForOptimization(doubleGetter);
  __native_PrepareFunctionForOptimization(arrayGetter);
  __native_PrepareFunctionForOptimization(access);
  __native_PrepareFunctionForOptimization(foo);

  state.a = true;
  state.b = true;
  assertEquals(0, access(double_arr));
  assertEquals(1, access([1, 2]));
  state.b = false;
  assertEquals(1, access(double_arr));
  assertEquals(1, access([1, 2]));

  assertEquals(1, foo(1, 2));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo(1, 2));
})();

// Exercises unused Type::None() SpeculativeAdditiveSafeIntegerAdd if
// --turbofan-additive-safe-int-feedback is re-enabled.
(function TestDeadUnusedAdditiveSafeInt() {
  function inner(c, skip, a, b) {
    const v = c ? 's' : 42;
    if (skip) return 0;
    const d = 5000000000 + v;
    let res = true;
    if (a) {
      const safe = Number.isSafeInteger(d);
      res = b ? safe : !safe;
    }
    return res ? 1 : 0;
  }

  function foo(skip, a, b) {
    return inner(true, skip, a, b);
  }

  __native_PrepareFunctionForOptimization(inner);
  __native_PrepareFunctionForOptimization(foo);
  inner(false, false, true, true);
  inner(false, false, true, false);
  inner(false, true, false, false);
  foo(true, false, false);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(true, false, false));
  assertEquals(0, foo(false, true, true));
  assertEquals(1, foo(false, true, false));
})();
