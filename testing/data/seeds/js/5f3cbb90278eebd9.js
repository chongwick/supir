function foo() {
  let v1 = 3.45;

  for (let i = 0; i < 5; i++) {
    const v8 = v1 + 2.25; // Float64 use
    v1 = 2.5; // Float64 input for v1's phi

    __native_OptimizeOsr();
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
