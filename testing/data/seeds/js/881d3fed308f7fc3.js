function foo() {
  for (let i = 0; i < 5; i++) {
    try {
      if (i > 0) {
        throw 0;
      }
    } catch {}
    __native_OptimizeOsr();
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
