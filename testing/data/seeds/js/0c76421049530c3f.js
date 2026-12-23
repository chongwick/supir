(async () => {
  // 1. Basic reduction on fulfilled and rejected promises.
  {
    async function catchTest(p) {
      return p.catch(e => -e);
    }
    __native_PrepareFunctionForOptimization(catchTest);
    assertEquals(42, await catchTest(Promise.resolve(42)));
    assertEquals(-5, await catchTest(Promise.reject(5)));
    __native_OptimizeMaglevOnNextCall(catchTest);
    assertEquals(42, await catchTest(Promise.resolve(42)));
    assertEquals(-5, await catchTest(Promise.reject(5)));
    assertMaglevved(catchTest);
  }

  // 2. Non-callable reaction behaves like identity.
  {
    async function nonCallableCatch(p) {
      return p.catch(123);
    }
    __native_PrepareFunctionForOptimization(nonCallableCatch);
    assertEquals(10, await nonCallableCatch(Promise.resolve(10)));
    assertEquals(10, await nonCallableCatch(Promise.resolve(10)));
    __native_OptimizeMaglevOnNextCall(nonCallableCatch);
    assertEquals(10, await nonCallableCatch(Promise.resolve(10)));
    assertMaglevved(nonCallableCatch);
  }

  // 3. Subclassed promise receiver.
  {
    class MyPromise extends Promise {}
    function subCatch(p) {
      return p.catch(e => -e);
    }
    __native_PrepareFunctionForOptimization(subCatch);
    const p1 = subCatch(MyPromise.reject(2));
    assertInstanceof(p1, MyPromise);
    assertEquals(-2, await p1);

    __native_OptimizeMaglevOnNextCall(subCatch);
    const p2 = subCatch(MyPromise.reject(3));
    assertInstanceof(p2, MyPromise);
    assertEquals(-3, await p2);
    assertMaglevved(subCatch);
  }

  // 4. Chained catch handler.
  {
    async function chainedCatch(p) {
      return p.catch(e => e + 1).catch(e => e * 2);
    }
    __native_PrepareFunctionForOptimization(chainedCatch);
    assertEquals(10, await chainedCatch(Promise.resolve(10)));
    assertEquals(6, await chainedCatch(Promise.reject(5)));
    __native_OptimizeMaglevOnNextCall(chainedCatch);
    assertEquals(10, await chainedCatch(Promise.resolve(10)));
    assertEquals(6, await chainedCatch(Promise.reject(5)));
    assertMaglevved(chainedCatch);
  }

  // 5. Catch with zero arguments (on_rejected defaults to undefined).
  {
    async function zeroArgsCatch(p) {
      return p.catch();
    }
    __native_PrepareFunctionForOptimization(zeroArgsCatch);
    assertEquals(42, await zeroArgsCatch(Promise.resolve(42)));
    let caught = false;
    try {
      await zeroArgsCatch(Promise.reject(5));
    } catch (e) {
      caught = true;
      assertEquals(5, e);
    }
    assertTrue(caught);

    __native_OptimizeMaglevOnNextCall(zeroArgsCatch);
    assertEquals(42, await zeroArgsCatch(Promise.resolve(42)));
    caught = false;
    try {
      await zeroArgsCatch(Promise.reject(5));
    } catch (e) {
      caught = true;
      assertEquals(5, e);
    }
    assertTrue(caught);
    assertMaglevved(zeroArgsCatch);
  }

  // 6. Catch with extra arguments (extra arguments are ignored).
  {
    async function extraArgsCatch(p) {
      return p.catch(e => -e, () => 'extra_ignored', 123);
    }
    __native_PrepareFunctionForOptimization(extraArgsCatch);
    assertEquals(42, await extraArgsCatch(Promise.resolve(42)));
    assertEquals(-5, await extraArgsCatch(Promise.reject(5)));
    __native_OptimizeMaglevOnNextCall(extraArgsCatch);
    assertEquals(42, await extraArgsCatch(Promise.resolve(42)));
    assertEquals(-5, await extraArgsCatch(Promise.reject(5)));
    assertMaglevved(extraArgsCatch);
  }

  // 7. Spread call p.catch(...args) (skips reduction and falls back to generic call).
  {
    async function spreadCatch(p, args) {
      return p.catch(...args);
    }
    __native_PrepareFunctionForOptimization(spreadCatch);
    assertEquals(42, await spreadCatch(Promise.resolve(42), [e => -e]));
    assertEquals(-5, await spreadCatch(Promise.reject(5), [e => -e]));
    assertEquals(42, await spreadCatch(Promise.resolve(42), []));
    __native_OptimizeMaglevOnNextCall(spreadCatch);
    assertEquals(42, await spreadCatch(Promise.resolve(42), [e => -e]));
    assertEquals(-5, await spreadCatch(Promise.reject(5), [e => -e]));
    assertEquals(42, await spreadCatch(Promise.resolve(42), []));
    assertMaglevved(spreadCatch);
  }

  // 8. Reduction registers a dependency on PromiseThenProtector.
  // When Promise.prototype.then is modified, the protector is invalidated,
  // the optimized code must deoptimize, and re-optimization must not re-reduce.
  {
    function testThenProtector(p) {
      return p.catch(x => x);
    }
    const p = Promise.resolve(1);
    __native_PrepareFunctionForOptimization(testThenProtector);
    testThenProtector(p);
    testThenProtector(p);
    __native_OptimizeMaglevOnNextCall(testThenProtector);
    testThenProtector(p);
    assertMaglevved(testThenProtector);

    // Invalidate PromiseThenProtector.
    Promise.prototype.then = function() {
      return 'patched';
    };
    assertUnoptimized(testThenProtector);
    assertEquals('patched', testThenProtector(p));

    // Re-optimization must refuse reduction and continue to invoke patched .then.
    __native_PrepareFunctionForOptimization(testThenProtector);
    testThenProtector(p);
    testThenProtector(p);
    __native_OptimizeMaglevOnNextCall(testThenProtector);
    assertEquals('patched', testThenProtector(p));
    assertMaglevved(testThenProtector);
  }
})();
