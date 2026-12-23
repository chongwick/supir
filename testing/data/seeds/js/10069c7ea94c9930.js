(function () {
  var array = [,];

  function filter() {
    return array.filter(v => v > 0);
  }

  __native_PrepareFunctionForOptimization(filter);
  filter(); filter();

  __native_OptimizeFunctionOnNextCall(filter);
  assertEquals(filter(), []);

  array.__proto__.push(6);
  // deopt
  var narr = filter();
  assertNotEquals(Object.getOwnPropertyDescriptor(narr, 0), undefined);
  assertEquals(narr, [6]);
})();
