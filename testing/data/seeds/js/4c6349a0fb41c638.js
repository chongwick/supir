function outer(y) {
  function inner() {
    var x = 10;
    (function() {
      // Access x from inner function to force it to be context allocated.
      x = 20;
      __native_DeoptimizeFunction(inner);
    })();
    // Variable y should be read from the outer context.
    return y;
  };
  __native_PrepareFunctionForOptimization(inner);
  ;
  __native_OptimizeFunctionOnNextCall(inner);
  return inner();
}

assertEquals(30, outer(30));
