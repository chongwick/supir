var foo = (function() {
  return eval("(function bar() { return 1; })");
})();
__native_PrepareFunctionForOptimization(foo);

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();

assertOptimized(foo);
