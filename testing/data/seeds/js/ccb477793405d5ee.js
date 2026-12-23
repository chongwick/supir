(function () {
  var array = [,];

  function next() {
    return array[Symbol.iterator]().next();
  }

  __native_PrepareFunctionForOptimization(next);
  assertEquals(next().value, undefined);
  assertEquals(next().value, undefined);

  __native_OptimizeFunctionOnNextCall(next);
  assertEquals(next().value, undefined);

  array.__proto__.push(5);
  assertEquals(next().value, 5);
})();
