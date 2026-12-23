(() => {
  function f(s) {
    return s.charAt();
  };
  __native_PrepareFunctionForOptimization(f);
  f('');
  f("");
  __native_OptimizeFunctionOnNextCall(f);
  f("");
})();
