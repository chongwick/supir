(function ForInTryCatchContrinueOsr() {
  var a = [1];

  function g() {
    for (var x in a) {
      try {
        for (var i = 0; i < 10; i++) {
          __native_OptimizeOsr();
          __native_PrepareFunctionForOptimization(g);
        }
        return;
      } catch(e) {
        continue;
      }
    }
  }

  __native_PrepareFunctionForOptimization(g);
  g();
})();

(function ForInContinueNestedOsr() {
  var a = [1];

  function g() {
    for (var x in a) {
      if (x) {
        for (var i = 0; i < 10; i++) {
          __native_OptimizeOsr();
          __native_PrepareFunctionForOptimization(g);
        }
      }
      continue;
    }
  }

  __native_PrepareFunctionForOptimization(g);
  g();
})();
