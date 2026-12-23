(function () {
  var array = [,];

  function findIndex() {
    return array.findIndex(v => v > 0);
  }

  __native_PrepareFunctionForOptimization(findIndex);
  findIndex(); findIndex();

  __native_OptimizeFunctionOnNextCall(findIndex);
  assertEquals(findIndex(), -1);

  array.__proto__.push(6);
  // deopt
  assertEquals(findIndex(), 0);
})();
