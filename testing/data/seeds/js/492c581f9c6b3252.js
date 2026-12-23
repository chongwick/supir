function foo() {
  for (let v1 = 0; v1 < 5; v1++) {
      const v3 = [1];
      for (const v4 of v3) {
          v3[2033] = 1;
      }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
