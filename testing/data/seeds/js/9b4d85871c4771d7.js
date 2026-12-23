function f() {
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      i >> (null & j);
    }
    __native_OptimizeOsr();
    i.p;
  }
}

__native_PrepareFunctionForOptimization(f);
f();
