(function () {
  var array = [,];

  function every() {
    return array.every(v => v > 0);
  }

  assertEquals(every(), true);

  array.__proto__.push(-6);
  assertEquals(every(), false);
})();
