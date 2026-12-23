(function() {
  async function foo(x) {
    return x;
  }

  assertPromiseResult((async () => {
    __native_PrepareFunctionForOptimization(foo);
    await foo(1);
    await foo(2);
    __native_OptimizeFunctionOnNextCall(foo);
    const p = new Proxy({}, {
      get(...args) {
        __native_DeoptimizeFunction(foo);
        return Reflect.get(...args);
      }
    });
    assertEquals(p, await foo(p));
  })());
})();
