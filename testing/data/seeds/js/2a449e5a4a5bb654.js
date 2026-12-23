function foo() {
  for (var i = 0; i < 10; i++) {
    __native_OptimizeOsr();
  }
}
__native_PrepareFunctionForOptimization(foo);
foo();
