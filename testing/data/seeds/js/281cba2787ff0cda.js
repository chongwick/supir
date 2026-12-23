function foo() {
  for (var a = 0; a < 2; a++) {
    if (a === 1) __native_OptimizeOsr();
    while (0 && 1) {
      for (var j = 1; j < 2; j++) { }
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
