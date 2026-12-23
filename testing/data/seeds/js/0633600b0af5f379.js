function* gen() {};
__native_PrepareFunctionForOptimization(gen);
(function warmup() {
  for (var i = 0; i < 100; ++i) {
    var g = gen();
    g.p = 42;
  }
})();

gc();   // Ensure no instance alive.
gen();  // Still has unused fields.
__native_OptimizeFunctionOnNextCall(gen);
gen();  // Was shrunk, boom!
