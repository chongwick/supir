function f() {
  for (var i = 0; i < 10; i++) {
    if (i == 5) __native_OptimizeOsr();
  }
}
__native_PrepareFunctionForOptimization(f);
f();
