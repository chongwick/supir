(function() {
  function foo() {
    return { [bla]() {} };
  }
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  try { foo() } catch(_) {};
})();
