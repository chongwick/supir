function foo() {
  for (let v0 = 0; v0 < 5; v0++) {
    1 * ([v0,,])[1];
    v6 = __native_OptimizeOsr();
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
