(function TestDirectOptimizationStillWorks() {
  function fun(x) {
    return x + 1;
  }
  __native_DisableEagerInlining(fun);
  __native_PrepareFunctionForOptimization(fun);
  assertEquals(43, fun(42));
  assertEquals(43, fun(42));
  __native_OptimizeMaglevOnNextCall(fun);
  assertEquals(43, fun(42));
  assertMaglevved(fun);
})();

(function TestDisablingOptimizationStillWorks() {
  function fun(x) {
    return x + 1;
  }
  __native_DisableEagerInlining(fun);
  __native_NeverOptimizeFunction(fun);
  __native_PrepareFunctionForOptimization(fun);
  assertEquals(43, fun(42));
  assertEquals(43, fun(42));
  __native_OptimizeMaglevOnNextCall(fun);
  assertEquals(43, fun(42));
  assertUnoptimized(fun);
})();

(function TestNonEagerInliningWithDependency() {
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

  // callee was non-eagerly inlined into caller, so caller must deoptimize.
  assertUnoptimized(caller);
  assertEquals(11, caller());
})();
