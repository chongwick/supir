(function () {
  var array = [,];

  function findLastIndex() {
    return array.findLastIndex(v => v > 0);
  }

  assertEquals(findLastIndex(), -1);

  array.__proto__.push(6);
  assertEquals(findLastIndex(), 0);

  array = [6, -1, 5];
  assertEquals(findLastIndex(), 2);
})();
