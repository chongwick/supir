(function() {
  async function fine() { }

  async function thrower() {
    await fine();
    throw new Error();
  }

  async function driver() {
    return await Promise.allSettled([fine(), fine(), thrower(), thrower()]);
  }

  async function test(f) {
    const results = await f();
    results.forEach((result, i) => {
      if (result.status === 'rejected') {
        const error = result.reason;
        assertInstanceof(error, Error);
        const stackRegexp = new RegExp("Error.+at thrower.+at " +
          `async Promise.allSettled \\(index ${ i }\\)` +
          ".+ at async driver.+at async test",
          "ms")
        assertMatches(stackRegexp, error.stack);
      }
    });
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
