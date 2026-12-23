(function () {
  var array = [,];

  function lastIndexOf(val) {
    return array.lastIndexOf(val);
  }

  __native_PrepareFunctionForOptimization(lastIndexOf);
  lastIndexOf(6); lastIndexOf(6);

  __native_OptimizeFunctionOnNextCall(lastIndexOf);
  assertEquals(lastIndexOf(6), -1);

  array.__proto__.push(6);
  // deopt
  assertEquals(lastIndexOf(6), 0);
})();
