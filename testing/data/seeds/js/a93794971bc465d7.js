(function TestHoleWithIndexedPrototypeProperty() {
  Object.prototype[1] = 99;

  function f(a) {
    let [x, y, z] = a;
    return x + y + z;
  }

  let arr = [10, , 30];

  __native_PrepareFunctionForOptimization(f);
  assertEquals(139, f(arr));
  assertEquals(139, f(arr));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(139, f(arr));
  assertOptimized(f);
})();
