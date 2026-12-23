(function() {
  var use_symbol = {
    [Symbol.hasInstance] : () => true
  };
  var use_symbol_double = {
    [Symbol.hasInstance] : 0.1
  };
  function bar(b) {
    if (b) return {} instanceof use_symbol_double;
  }
  __native_PrepareFunctionForOptimization(bar);
  function foo(b) { return bar(); }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();
