(function() {
  function foo(x) {
    return ArrayBuffer.isView({x}.x);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(Symbol()));
  assertFalse(foo("some string"));
  assertFalse(foo(new Object()));
  assertFalse(foo(new Array()));
  assertFalse(foo(new ArrayBuffer(1)));
  assertTrue(foo(new Int32Array(1)));
  assertTrue(foo(new DataView(new ArrayBuffer(1))));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(Symbol()));
  assertFalse(foo("some string"));
  assertFalse(foo(new Object()));
  assertFalse(foo(new Array()));
  assertFalse(foo(new ArrayBuffer(1)));
  assertTrue(foo(new Int32Array(1)));
  assertTrue(foo(new DataView(new ArrayBuffer(1))));
  assertOptimized(foo);
})();

// Test that ObjectIsArrayBufferView lowering works correctly
// in MachineLoweringReducer in the case that the input is
// some arbitrary tagged value.
(function() {
  function foo(x) {
    return ArrayBuffer.isView(x);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo(1));
  assertFalse(foo(1.1));
  assertFalse(foo(Symbol()));
  assertFalse(foo("some string"));
  assertFalse(foo(new Object()));
  assertFalse(foo(new Array()));
  assertFalse(foo(new ArrayBuffer(1)));
  assertTrue(foo(new Int32Array(1)));
  assertTrue(foo(new DataView(new ArrayBuffer(1))));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo(1));
  assertFalse(foo(1.1));
  assertFalse(foo(Symbol()));
  assertFalse(foo("some string"));
  assertFalse(foo(new Object()));
  assertFalse(foo(new Array()));
  assertFalse(foo(new ArrayBuffer(1)));
  assertTrue(foo(new Int32Array(1)));
  assertTrue(foo(new DataView(new ArrayBuffer(1))));
  assertOptimized(foo);
})();
