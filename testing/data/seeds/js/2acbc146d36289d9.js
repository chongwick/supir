(function testNonInternalizedVsInternalized() {
  Object.defineProperty(globalThis, 'P1', {
    value: 'true',
    configurable: true,
  });

  function foo(act) {
    let a = P1;
    if (!act) return;
    return a === 'true';
  }

  __native_PrepareFunctionForOptimization(foo);
  assertTrue(foo(true));

  let non_intern = String.fromCharCode(116, 114, 117, 101);
  delete globalThis.P1;
  Object.defineProperty(globalThis, 'P1', {
    value: non_intern,
    writable: false,
  });
  foo(false);

  if (__native_IsTurbofanEnabled() && __native_IsConcurrentRecompilationSupported()) {
    __native_WaitForBackgroundOptimization();
    const sync_point = 'TurboshaftMachineLowering';
    const timeout_ms = 10000;
    __native_BlockAt(sync_point, timeout_ms);
    __native_OptimizeFunctionOnNextCall(foo, 'concurrent');
    foo(false);
    assertTrue(__native_WaitUntilBlocked(sync_point, timeout_ms));

    __native_InternalizeString(non_intern);
    gc();

    assertTrue(__native_Resume(sync_point));
    __native_FinalizeOptimization();
  }

  assertTrue(foo(true));
})();

(function testTwoNonInternalized() {
  let init = __native_InternalizeString(String.fromCharCode(104, 101, 108, 108, 111));
  Object.defineProperty(globalThis, 'P2a', {
    value: init,
    configurable: true,
  });
  Object.defineProperty(globalThis, 'P2b', {
    value: init,
    configurable: true,
  });

  function bar(act) {
    let a = P2a;
    let b = P2b;
    if (!act) return;
    return a === b;
  }

  __native_PrepareFunctionForOptimization(bar);
  assertTrue(bar(true));

  let s1 = String.fromCharCode(104, 101, 108, 108, 111, 95, 53, 56, 55);
  let s2 = String.fromCharCode(104, 101, 108, 108, 111, 95, 53, 56, 55);
  delete globalThis.P2a;
  delete globalThis.P2b;
  Object.defineProperty(globalThis, 'P2a', { value: s1, writable: false });
  Object.defineProperty(globalThis, 'P2b', { value: s2, writable: false });
  bar(false);

  if (__native_IsTurbofanEnabled() && __native_IsConcurrentRecompilationSupported()) {
    __native_WaitForBackgroundOptimization();
    const sync_point = 'TurboshaftMachineLowering';
    const timeout_ms = 10000;
    __native_BlockAt(sync_point, timeout_ms);
    __native_OptimizeFunctionOnNextCall(bar, 'concurrent');
    bar(false);
    assertTrue(__native_WaitUntilBlocked(sync_point, timeout_ms));

    __native_InternalizeString(s1);
    __native_InternalizeString(s2);
    gc();

    assertTrue(__native_Resume(sync_point));
    __native_FinalizeOptimization();
  }

  assertTrue(bar(true));
})();
