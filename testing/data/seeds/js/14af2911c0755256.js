(function () {
  var array = [,];

  function find() {
    return array.find(v => v > 0);
  }

  __native_PrepareFunctionForOptimization(find);
  find(); find();

  __native_OptimizeFunctionOnNextCall(find);
  assertEquals(find(), undefined);

  array.__proto__.push(6);
  // deopt
  assertEquals(find(), 6);
})();
