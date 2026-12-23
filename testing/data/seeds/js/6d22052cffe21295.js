var f = (function() {
  var max = Math.max;
  return function f() { return max(0, -1); };
})();
__native_PrepareFunctionForOptimization(f);

assertEquals(0, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(0, f());
