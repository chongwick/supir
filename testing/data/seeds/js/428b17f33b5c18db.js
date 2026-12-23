(function () {
  var array = [,];

  function next() {
    return array[Symbol.iterator]().next();
  }

  assertEquals(next().value, undefined);

  array.__proto__.push(5);
  assertEquals(next().value, 5);
})();
