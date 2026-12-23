(function() {
  "use strict";

  var instantReturn = false;
  function inner() {
    if (instantReturn) return;
    assertSame(3, arguments.length);
    assertSame(1, arguments[0]);
    assertSame(2, arguments[1]);
    assertSame(3, arguments[2]);
  }
  __native_EnsureFeedbackVectorForFunction(inner);

  function outer() {
    inner(1,2,3);
    for (var i = 0; i < 3; i++) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(outer);
    }
  }
  __native_PrepareFunctionForOptimization(outer);

  outer();
})();
