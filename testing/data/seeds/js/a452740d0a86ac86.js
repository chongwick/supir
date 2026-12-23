(function TestCustomIteratorBailout() {
  let arr = [10, 20];
  arr[Symbol.iterator] = function*() {
    yield 99;
    yield 88;
  };

  function f(a) {
    let [x, y] = a;
    return x + y;
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(187, f(arr));
  assertEquals(187, f(arr));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(187, f(arr));
  assertOptimized(f);
})();
