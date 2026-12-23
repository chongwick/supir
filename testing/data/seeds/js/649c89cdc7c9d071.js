const maxLenSymbol = Symbol('a'.repeat(__native_StringMaxLength()));

(function TestSyncTryCatch() {
  function f(key) {
    try {
      return { [key]: () => {} };
    } catch (e) {
      return e;
    }
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals('x', f('x').x.name);
  assertEquals('y', f('y').y.name);
  __native_OptimizeFunctionOnNextCall(f);
  assertInstanceof(f(maxLenSymbol), RangeError);
})();

(function TestAsyncGeneratorReject() {
  const keys = ['x', 'y', maxLenSymbol];
  let idx = 0;
  function getKey() {
    return keys[idx++];
  }
  async function* ag() {
    return { [getKey()]: () => {} };
  }

  __native_PrepareFunctionForOptimization(ag);
  assertPromiseResult(ag().next(), r => {
    assertTrue(r.done);
    assertEquals('x', r.value.x.name);
  });
  assertPromiseResult(ag().next(), r => {
    assertTrue(r.done);
    assertEquals('y', r.value.y.name);
  });
  __native_OptimizeFunctionOnNextCall(ag);
  assertPromiseResult(
      ag().next(), assertUnreachable,
      e => assertInstanceof(e, RangeError));
})();
