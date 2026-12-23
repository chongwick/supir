(function () {
  var array = [,];

  function findIndex() {
    return array.findIndex(v => v > 0);
  }

  assertEquals(findIndex(), -1);

  array.__proto__.push(6);
  assertEquals(findIndex(), 0);
})();
