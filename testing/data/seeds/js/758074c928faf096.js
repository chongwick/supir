(() => {
  function f(object) {
    try {
      with (object) { return x }
    } catch(e) {
      return e
    }
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals(23, f({ x:23 }));
  assertEquals(42, f({ x:42 }));
  assertInstanceof(f(null), TypeError);
  assertInstanceof(f(undefined), TypeError);
  __native_OptimizeFunctionOnNextCall(f);
  assertInstanceof(f(null), TypeError);
  assertInstanceof(f(undefined), TypeError);
})();
