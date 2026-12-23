(function () {
  var array = [,];

  function every() {
    return array.every(v => v > 0);
  }

  __native_PrepareFunctionForOptimization(every);
  every(); every();

  __native_OptimizeFunctionOnNextCall(every);
  assertEquals(every(), true);

  array.__proto__.push(-6);
  //deopt
  assertEquals(every(), false);
})();
