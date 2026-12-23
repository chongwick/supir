(function() {
  async function fine() { }

  async function thrower() {
    await fine();
    throw new Error();
  }

  async function driver() {
    await Promise.any([thrower(), thrower()]);
  }

  async function test(f) {
    try {
      await f();
      assertUnreachable();
    } catch (e) {
      assertInstanceof(e, AggregateError);
      assertEquals(2, e.errors.length);
      assertMatches(/Error.+at thrower.+at async Promise.any \(index 0\).+at async driver.+at async test/ms, e.errors[0].stack);
      assertMatches(/Error.+at thrower.+at async Promise.any \(index 1\).+at async driver.+at async test/ms, e.errors[1].stack);
    }
  }

  assertPromiseResult((async () => {
    __native_PrepareFunctionForOptimization(thrower);
    __native_PrepareFunctionForOptimization(driver);
    await test(driver);
    await test(driver);
    __native_OptimizeFunctionOnNextCall(thrower);
    await test(driver);
    __native_OptimizeFunctionOnNextCall(driver);
    await test(driver);
  })());
})();
