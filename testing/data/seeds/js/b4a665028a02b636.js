(function () {
  var array = [,];

  function increment(v, k, arr) { arr[k] = v + 1; }
  function forEach() {
    array.forEach(increment);
  }

  forEach();
  assertEquals(array, [,]);

  // behavior from the prototype
  array.__proto__.push(5);
  assertEquals(Object.getOwnPropertyDescriptor(array, 0), undefined);
  forEach();
  assertNotEquals(Object.getOwnPropertyDescriptor(array, 0), undefined);
  assertEquals(array[0], 6);
})();
