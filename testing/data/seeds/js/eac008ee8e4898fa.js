var f = (function() {
  "use asm";
  function foo(x) {
    return x == 0;
  }
  return foo;
})();

__native_PrepareFunctionForOptimization(f);

function deopt(f) {
  return {
    toString : function() {
      __native_DeoptimizeFunction(f);
      return "2";
    }
  };
}

__native_OptimizeFunctionOnNextCall(f);
assertFalse(f(deopt(f)));
