(function testRestParametersVariableIndex() {
  function g(...args) {
    let s = 0;
    for (let i = 0; i < args.length; ++i) s += args[i];
    return s;
  }

  function f(x, y) {
    // (a) args[i] is dead code since args.length is 0.
    const a = g();
    // (b) args[i] always yields the first element.
    const b = g(x);
    // (c) args[i] can yield either x or y.
    const c = g(x, y);
    return a + b + c;
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(4, f(1, 2));
  assertEquals(5, f(2, 1));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(4, f(1, 2));
  assertEquals(5, f(2, 1));
})();
