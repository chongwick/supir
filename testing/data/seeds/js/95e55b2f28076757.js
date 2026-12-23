function foo() {
  for (let i = 0; i < 5; i++) {
    Math.clz32(Math);
    __native_OptimizeOsr();
  }
}
__native_PrepareFunctionForOptimization(foo);
foo();
