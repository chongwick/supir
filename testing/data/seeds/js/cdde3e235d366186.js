(function() {
  var key = "s";
  function f(object) { return object[key]; };
  __native_PrepareFunctionForOptimization(f);
  f("");
  f("");
  __native_OptimizeFunctionOnNextCall(f);
  f("");
  assertOptimized(f);
})();
