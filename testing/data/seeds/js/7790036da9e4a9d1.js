(function () {
  var array = [,];

  function slice() {
    return array.slice();
  }

  __native_PrepareFunctionForOptimization(slice);
  slice(); slice();

  __native_OptimizeFunctionOnNextCall(slice);

  assertEquals(slice(), [,]);

  array.__proto__.push(5);
  // deopt
  var narr = slice();
  assertNotEquals(Object.getOwnPropertyDescriptor(narr, 0), undefined);
  assertEquals(narr[0], 5);
})();
