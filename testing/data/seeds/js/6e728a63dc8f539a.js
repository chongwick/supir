function opt(g) {
  for (var X = 0; X < 1; X++) {
    new function() {
      this.y;
    }().x;
    (g || g && (g || -N)(g && 0)).y = 0;
  }
  (function() {
    g;
  });
};
__native_PrepareFunctionForOptimization(opt);
opt({});
__native_OptimizeFunctionOnNextCall(opt);
opt({});
