(function () {
  var array = [,];

  function slice() {
    return array.slice();
  }

  assertEquals(slice(), [,]);

  array.__proto__.push(5);
  var narr = slice();
  assertNotEquals(Object.getOwnPropertyDescriptor(narr, 0), undefined);
  assertEquals(narr[0], 5);
})();
