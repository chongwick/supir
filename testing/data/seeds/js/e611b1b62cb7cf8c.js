(function () {
  var array = [, 3];

  function accumulate (prev, cur, curIdx, arr) { arr[curIdx] = cur + prev; }
  function reduce() {
    array.reduce(accumulate);
  }

  __native_PrepareFunctionForOptimization(reduce);
  reduce(); reduce();

  __native_OptimizeFunctionOnNextCall(reduce);

  reduce();
  assertEquals(array, [,3]);

  array.__proto__.push(3);
  // deopt
  reduce();
  assertEquals(array, [, 6]);
  assertEquals(Object.getOwnPropertyDescriptor(array, 0), undefined);
})();
