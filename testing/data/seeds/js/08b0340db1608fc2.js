(function () {
  async function foo() {
    for (let i = 0; i == 1; i++) {
      780109, { get: function() { } }; await 7;
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  __native_OptimizeMaglevOnNextCall(foo);
  foo();
})();
