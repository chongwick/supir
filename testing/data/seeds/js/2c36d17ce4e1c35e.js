(function () {
  var array = [,];

  function some() {
    return array.some(v => v > 0);
  }

  __native_PrepareFunctionForOptimization(some);
  some(); some();

  __native_OptimizeFunctionOnNextCall(some);
  assertEquals(some(), false);

  array.__proto__.push(6);
  //deopt
  assertEquals(some(), true);
})();
