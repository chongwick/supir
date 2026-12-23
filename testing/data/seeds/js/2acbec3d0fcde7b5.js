(function TestHoleCheckElisionInDefault() {
  function f1() {
    let [x = z, y = z, z] = [, , 0];
    return x + y + z;
  }

  assertThrows(() => f1(), ReferenceError);

  function f2() {
    let [x = z, y = z, z] = [1, , 0];
    return x + y + z;
  }

  assertThrows(() => f2(), ReferenceError);
})();
