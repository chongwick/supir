(function() {
  async function fine() { }

  async function thrower() {
    await fine();
    throw new Error();
  }

  async function driver() {
    await Promise.all([fine(), fine(), thrower(), thrower()]);
  }

  async function test(f) {
    try {
      await f();
      assertUnreachable();
    } catch (e) {
      assertInstanceof(e, Error);
      assertMatches(/Error.+at thrower.+at async Promise.all \(index 2\).+at async driver.+at async test/ms, e.stack);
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
