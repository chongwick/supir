(function () {
  var array = [,];

  function findLast() {
    return array.findLast(v => v > 0);
  }

  assertEquals(findLast(), undefined);

  array.__proto__.push(6);
  assertEquals(findLast(), 6);

  array = [6, -1, 5];
  assertEquals(findLast(), 5);
})();
