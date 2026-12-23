function foo() {
  const o5 = {
    "apply": undefined,
    o() {
        super.valueOf();
    },
  };
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
