(function () {
  var array = [,];

  function filter() {
    return array.filter(v => v > 0);
  }

  assertEquals(filter(), []);

  array.__proto__.push(6);
  var narr = filter();
  assertNotEquals(Object.getOwnPropertyDescriptor(narr, 0), undefined);
  assertEquals(narr, [6]);
})();
