(function () {
  var array = [,];

  function increment (v, k, arr) { arr[k] = v + 1; }
  function forEach() {
    array.forEach(increment);
  }
  __native_PrepareFunctionForOptimization(forEach);
  forEach(); forEach();

  __native_OptimizeFunctionOnNextCall(forEach);

  forEach();
  assertEquals(array, [,]);

  array.__proto__.push(5);
  assertEquals(Object.getOwnPropertyDescriptor(array, 0), undefined);
  // deopt
  forEach();
  assertNotEquals(Object.getOwnPropertyDescriptor(array, 0), undefined);
  assertEquals(array[0], 6);  // this reads from the prototype
})();
