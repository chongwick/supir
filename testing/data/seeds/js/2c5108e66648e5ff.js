const Probe = (function() {
  return {
    probe: () => {},
  };
})();

const foo = (a1) => {
  function bar() {
    for (let i = 0; i < 5; i++) {
      Probe.probe();
      eval();
    }
  }
  __native_PrepareFunctionForOptimization(bar);
  return bar();
};

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
