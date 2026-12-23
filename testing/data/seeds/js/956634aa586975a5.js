(function () {
  let arr = [, 3];
  function inlined() {
  }
  function foo() {
    arr.reduce(inlined);
  };
  __native_PrepareFunctionForOptimization(foo);
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();
