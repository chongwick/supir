(function () {
  var array = [, , , ,];

  function pop() {
    return array.pop();
  }

  __native_PrepareFunctionForOptimization(pop);

  assertEquals(pop(), undefined);
  assertEquals(pop(), undefined);

  __native_OptimizeFunctionOnNextCall(pop);
  assertEquals(pop(), undefined);

  array.__proto__.push(6);
  assertEquals(pop(), 6);
})();
