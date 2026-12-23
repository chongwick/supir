(function testOptimizedJS() {
  function add(a, b) {
    return a + b;
  };
  __native_PrepareFunctionForOptimization(add);
  add(21, 21);
  __native_OptimizeFunctionOnNextCall(add);
  add(20, 22);
})();
