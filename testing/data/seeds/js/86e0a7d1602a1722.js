(function () {
  var array = [,];

  function map() {
    return array.map(x => x + 1);
  }

  __native_PrepareFunctionForOptimization(map);
  map(); map();

  __native_OptimizeFunctionOnNextCall(map);

  assertEquals(map(), [,]);

  array.__proto__.push(5);
  // deopt
  var narr = map();
  assertNotEquals(Object.getOwnPropertyDescriptor(narr, 0), undefined);
  assertEquals(narr[0], 6);
})();
