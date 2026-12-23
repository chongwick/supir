(function() {
  function foo(a) {
    var y = 1;
    var z = 0;
    if (a) {
      y = -1;
      z = -0;
    }
    return z + (0 * y);
  }
  assertEquals(-0, foo(true));
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo(false));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(-0, foo(true));
})();


(function() {
  function foo(a) {
    var x = a ? -0 : 0;
    return x + (x % 1);
  }
  assertEquals(-0, foo(true));
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo(false));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(-0, foo(true));
})();


(function() {
  function foo(a) {
    var x = a ? -0 : 0;
    return x + (x % -1);
  }
  assertEquals(-0, foo(true));
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(0, foo(false));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(-0, foo(true));
})();
