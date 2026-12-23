(function () {
  var array = [,];

  function find() {
    return array.find(v => v > 0);
  }

  assertEquals(find(), undefined);

  array.__proto__.push(6);
  assertEquals(find(), 6);
})();
