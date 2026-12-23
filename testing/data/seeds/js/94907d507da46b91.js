(function () {
  var array = [,];

  function map() {
    return array.map(x => x + 1);
  }

  assertEquals(map(), [,]);

  array.__proto__.push(5);
  var narr = map();
  assertNotEquals(Object.getOwnPropertyDescriptor(narr, 0), undefined);
  assertEquals(narr[0], 6);
})();
