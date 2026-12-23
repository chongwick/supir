(function () {
  var array = [,];

  function some() {
    return array.some(v => v > 0);
  }

  assertEquals(some(), false);

  array.__proto__.push(6);
  assertEquals(some(), true);
})();
