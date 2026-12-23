function foo() {
  for (let i = 0; i < 5; i++) {
    __native_OptimizeOsr();
    const x = i ?? 10;
    Promise.resolve(x);
    function inner() { }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
