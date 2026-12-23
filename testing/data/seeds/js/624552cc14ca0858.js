(function () {
  var array = [,];

  function lastIndexOf(val) {
    return array.lastIndexOf(val);
  }

  assertEquals(lastIndexOf(6), -1);

  array.__proto__.push(6);
  assertEquals(lastIndexOf(6), 0);
})();
