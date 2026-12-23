function foo() {
  with ([]) {
    const o = {
      valueOf() {},
    };
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
