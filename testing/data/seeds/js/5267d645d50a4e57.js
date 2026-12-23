(function TestObjectLiteralStaysOptimized() {
  function make(x) {
    return {a: x};
  }

  __native_PrepareFunctionForOptimization(make);
  // The literal needs two executions before its feedback has a boilerplate.
  make({});
  assertTrue(__native_HasOwnConstDataProperty(make({}), "a"));

  __native_OptimizeMaglevOnNextCall(make);
  const marker = {};
  const o = make(marker);
  assertSame(marker, o.a);
  assertMaglevved(make);
  assertTrue(__native_HasOwnConstDataProperty(o, "a"));
})();

// Same, but the const field has Smi representation. The representation is
// determined by the first store; there is no runtime function to assert it,
// so the test relies on 1 giving a Smi field. The property name differs from
// the one above because object literals of the same shape share their map
// transitions, and the field of the transition above already has HeapObject
// representation.
(function TestObjectLiteralSmiStaysOptimized() {
  function make(x) {
    return {b: x};
  }

  __native_PrepareFunctionForOptimization(make);
  make(1);
  assertTrue(__native_HasOwnConstDataProperty(make(2), "b"));

  __native_OptimizeMaglevOnNextCall(make);
  const o = make(3);
  assertEquals(3, o.b);
  assertMaglevved(make);
  assertTrue(__native_HasOwnConstDataProperty(o, "b"));
})();

// Same, but the const field has Double representation.
(function TestObjectLiteralDoubleStaysOptimized() {
  function make(x) {
    return {c: x};
  }

  __native_PrepareFunctionForOptimization(make);
  make(1.5);
  assertTrue(__native_HasOwnConstDataProperty(make(2.5), "c"));

  __native_OptimizeMaglevOnNextCall(make);
  const o = make(3.5);
  assertEquals(3.5, o.c);
  assertMaglevved(make);
  assertTrue(__native_HasOwnConstDataProperty(o, "c"));
})();
