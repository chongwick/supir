(function() {
  "use asm";
  var f = function() {
    for (var i = 0; i < 10; i++) {
      if (i == 5) {
        __native_OptimizeOsr();
      }
    }
    with (Object());
  };
  __native_PrepareFunctionForOptimization(f);
  return f;
})()();
