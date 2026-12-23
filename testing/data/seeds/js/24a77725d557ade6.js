(function() {
  var gaga = "gaga";
  function foo(a) {
    let y = Math.min(Infinity ? gaga : Infinity, -0) / 0;
    if (a) y = -0;
    return y ? 1 : 0;
  }
  __native_PrepareFunctionForOptimization(foo);
  foo(false);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(false));
})();

(function() {
  var gaga = "gaga";
  function foo(a) {
    let y = Math.min(Infinity ? gaga : Infinity, -0) % 0;
    if (a) y = 1.3;
    return y ? 1 : 0;
  }
  __native_PrepareFunctionForOptimization(foo);
  foo(false);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(0, foo(false));
})();
