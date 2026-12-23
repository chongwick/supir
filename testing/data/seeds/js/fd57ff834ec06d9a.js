function foo() {
  for (let i = 0; i < 14; ++i) {
    let x = (1 / -i);
    if (i == 0) assertEquals(x, -Infinity);
  }
}

foo();
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeMaglevOnNextCall(foo);
foo();
