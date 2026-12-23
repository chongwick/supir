(function TestEagerInliningBaseline() {
  const proto = { x: 1 };
  const obj = Object.create(proto);

  function callee() {
    return obj.x;
  }

  function caller() {
    return callee() + 10;
  }

  __native_PrepareFunctionForOptimization(callee);
  __native_PrepareFunctionForOptimization(caller);
  assertEquals(11, caller());
  assertEquals(11, caller());

  __native_OptimizeMaglevOnNextCall(caller);
  assertEquals(11, caller());
  assertMaglevved(caller);

  // Invalidate prototype stability dependency.
  proto.y = 2;

  // callee was eagerly inlined into caller, so caller must deoptimize.
  assertUnoptimized(caller);
  assertEquals(11, caller());
})();

(function TestEagerInliningDisabled() {
  const proto = { x: 1 };
  const obj = Object.create(proto);

  function callee() {
    return obj.x;
  }
  __native_DisableEagerInlining(callee);

  function caller() {
    return callee() + 10;
  }

  __native_PrepareFunctionForOptimization(callee);
  __native_PrepareFunctionForOptimization(caller);
  assertEquals(11, caller());
  assertEquals(11, caller());

  __native_OptimizeMaglevOnNextCall(caller);
  assertEquals(11, caller());
  assertMaglevved(caller);

  // Invalidate prototype stability dependency.
  proto.y = 2;

  // Eager inlining was disabled and non-eager inlining is disabled, so callee
  // was not inlined. caller must remain Maglevved.
  assertMaglevved(caller);
  assertEquals(11, caller());
})();
