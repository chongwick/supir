(function () { // Shared function context.
  let x = 0;
  function bar() {
    x = x + 1;
  }

  while (x < 10) {
    function foo() {
      var y = x; // We load 'x' from the top context.
      var z = true;
        for (var i = 1; i < 3; ++i) {
          bar(); // Inlining, we load/store 'x' again, these should
                 // alias with the previous 'x'.
          if (y + i != x) z = false;
        }
      assertTrue(z);
    }
    __native_PrepareFunctionForOptimization(bar);
    __native_PrepareFunctionForOptimization(foo);
    foo();
    __native_OptimizeFunctionOnNextCall(foo);
  }
})();
