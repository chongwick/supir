async function foo() {
  for (let i = 0; i < 1; i++) {
    while (i !== i) {
      await 42;
      function unused() {}
      return;
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
