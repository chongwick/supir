function F0() {
  for (const v5 of "kA") {
    for (let [v10, ...v11] of "p") {
      function f13() {
        try { (1).slice(); } catch (e) {}
        return f13;
      }
      f13().call();
      gc({execution: "async"}).finally(v11);
    }
    __native_OptimizeOsr();
  }
}
__native_PrepareFunctionForOptimization(F0);
F0();
