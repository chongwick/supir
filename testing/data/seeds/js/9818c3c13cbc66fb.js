(function yieldUndefinedOnFastPath() {
  function* gen() {
    yield undefined;
    yield undefined;
  }

  function callNext(g) {
    return g.next();
  }
  __native_PrepareFunctionForOptimization(callNext);

  const g = gen();
  let res = callNext(g);
  assertEquals(undefined, res.value);
  assertFalse(res.done);

  __native_OptimizeMaglevOnNextCall(callNext);
  res = callNext(g);
  assertEquals(undefined, res.value);
  assertFalse(res.done);
})();

// Same as above, with the generator body in Sparkplug: covers the baseline ack.
(function yieldUndefinedOnFastPathBaselineBody() {
  function* gen() {
    yield undefined;
    yield undefined;
  }
  __native_CompileBaseline(gen);

  function callNext(g) {
    return g.next();
  }
  __native_PrepareFunctionForOptimization(callNext);

  const g = gen();
  let res = callNext(g);
  assertEquals(undefined, res.value);
  assertFalse(res.done);

  __native_OptimizeMaglevOnNextCall(callNext);
  res = callNext(g);
  assertEquals(undefined, res.value);
  assertFalse(res.done);
  assertTrue(__native_ActiveTierIsSparkplug(gen));
})();

// Same as above, with the generator body in Maglev: covers the Maglev ack.
(function yieldUndefinedOnFastPathMaglevBody() {
  function* gen() {
    yield undefined;
    yield undefined;
  }
  __native_PrepareFunctionForOptimization(gen);
  for (const _ of gen());
  __native_OptimizeMaglevOnNextCall(gen);

  function callNext(g) {
    return g.next();
  }
  __native_PrepareFunctionForOptimization(callNext);

  const g = gen();  // Maglev-compiles the body.
  let res = callNext(g);
  assertEquals(undefined, res.value);
  assertFalse(res.done);

  __native_OptimizeMaglevOnNextCall(callNext);
  res = callNext(g);
  assertEquals(undefined, res.value);
  assertFalse(res.done);
  assertOptimized(gen);
})();

// Skip path + lazy deopt: the continuation must wrap the returned value, which
// is the bare yielded value rather than a result object.
(function lazyDeoptOnFastPath() {
  function* gen() {
    yield 1;
    __native_DeoptimizeFunction(callNext);
    yield 42;
    yield undefined;
  }

  function callNext(g) {
    return g.next();
  }
  __native_PrepareFunctionForOptimization(callNext);

  const g = gen();
  callNext(g);

  __native_OptimizeMaglevOnNextCall(callNext);
  let res = callNext(g);
  assertUnoptimized(callNext);
  assertEquals(42, res.value);
  assertFalse(res.done);

  res = g.next();
  assertEquals(undefined, res.value);
  assertFalse(res.done);
})();

// A try-catch around the call disables the handshake, so the body allocates
// the result object itself. Yielding `undefined` must still work, including
// when the call lazy-deopts.
(function lazyDeoptWithoutHandshake() {
  function* gen() {
    yield undefined;
    __native_DeoptimizeFunction(callNext);
    yield undefined;
  }

  function callNext(g) {
    try {
      return g.next();
    } catch (e) {
      return e;
    }
  }
  __native_PrepareFunctionForOptimization(callNext);

  const g = gen();
  let res = callNext(g);
  assertEquals(undefined, res.value);
  assertFalse(res.done);

  __native_OptimizeMaglevOnNextCall(callNext);
  res = callNext(g);
  assertUnoptimized(callNext);
  assertEquals(undefined, res.value);
  assertFalse(res.done);

  res = g.next();
  assertEquals(undefined, res.value);
  assertTrue(res.done);
})();

// The generator returning `undefined` closes it and must be reported as done,
// never as a skipped allocation.
(function returnUndefined() {
  function* gen() {
    yield 1;
    return undefined;
  }

  function callNext(g) {
    return g.next();
  }
  __native_PrepareFunctionForOptimization(callNext);

  let g = gen();
  callNext(g);
  callNext(g);

  __native_OptimizeMaglevOnNextCall(callNext);
  g = gen();
  let res = callNext(g);
  assertEquals(1, res.value);
  assertFalse(res.done);

  res = callNext(g);
  assertEquals(undefined, res.value);
  assertTrue(res.done);

  res = callNext(g);
  assertEquals(undefined, res.value);
  assertTrue(res.done);
})();
