(function() {
  function foo() {
      assertThrowsAsync(new Promise(() => { __native_DeoptimizeFunction(foo); throw new Error(); }));
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();
