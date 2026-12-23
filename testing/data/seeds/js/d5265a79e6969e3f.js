(function () {
  var array = [,];

  function pop() {
    return array.pop();
  }

  assertEquals(pop(), undefined);
})();


(function () {
  var array = [,];

  function pop() {
    return array.pop();
  }

  array.__proto__.push(6);
  assertEquals(pop(), 6);
})();
